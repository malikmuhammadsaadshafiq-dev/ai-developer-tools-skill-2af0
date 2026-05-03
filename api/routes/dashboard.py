import json
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from api.database import get_db
from api.models import User, Assessment, Attempt
from api.schemas import DashboardOut, AttemptOut
from api.auth import get_current_user

router = APIRouter(prefix="/api", tags=["dashboard"])


@router.get("/dashboard", response_model=DashboardOut)
async def dashboard(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    # Latest assessment for weak areas + radar
    res = await db.execute(
        select(Assessment)
        .where(Assessment.user_id == user.id)
        .order_by(Assessment.created_at.desc())
        .limit(1)
    )
    assessment = res.scalar_one_or_none()
    weak_areas: list[str] = []
    radar: dict[str, float] = {}

    if assessment:
        data = json.loads(assessment.score_json)
        weak_areas = data.get("weak_skills", [])
        score = float(data.get("score", 50.0))
        radar = {skill: round(max(0.0, score - 10 + i * 5), 1) for i, skill in enumerate(weak_areas)}

    # Recent attempts
    res = await db.execute(
        select(Attempt)
        .where(Attempt.user_id == user.id)
        .order_by(Attempt.created_at.desc())
        .limit(10)
    )
    attempts = res.scalars().all()

    return DashboardOut(
        current_streak=user.current_streak,
        longest_streak=user.longest_streak,
        weak_areas=weak_areas,
        radar=radar,
        recent_attempts=[AttemptOut.model_validate(a) for a in attempts],
    )
