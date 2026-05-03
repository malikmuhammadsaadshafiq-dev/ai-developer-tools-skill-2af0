import json
import random
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from api.database import get_db
from api.models import User, Challenge, Assessment
from api.schemas import ChallengeOut
from api.auth import get_current_user

router = APIRouter(prefix="/api/practice", tags=["practice"])


@router.get("/feed", response_model=list[ChallengeOut])
async def practice_feed(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    # Load user's weak skills from their latest assessment
    res = await db.execute(
        select(Assessment)
        .where(Assessment.user_id == user.id)
        .order_by(Assessment.created_at.desc())
        .limit(1)
    )
    assessment = res.scalar_one_or_none()
    weak_skills: list[str] = []
    if assessment:
        data = json.loads(assessment.score_json)
        weak_skills = data.get("weak_skills", [])

    res = await db.execute(select(Challenge))
    all_ch = list(res.scalars().all())

    if weak_skills:
        weighted = [
            c for c in all_ch
            if any(w.lower() in (c.title + c.prompt).lower() for w in weak_skills)
        ]
        pool = weighted if len(weighted) >= 5 else all_ch
    else:
        pool = all_ch

    chosen = random.sample(pool, min(5, len(pool)))
    return [ChallengeOut.model_validate(c) for c in chosen]
