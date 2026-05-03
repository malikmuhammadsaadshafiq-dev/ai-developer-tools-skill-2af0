import json
import random
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from api.database import get_db
from api.models import User, Challenge, Assessment
from api.schemas import AssessStartIn, AssessSubmitIn, DiagnosticReport, ChallengeOut
from api.auth import get_current_user
from api.llm import assess_skills

router = APIRouter(prefix="/api/assess", tags=["assess"])


@router.post("/start", response_model=list[ChallengeOut])
async def start_assessment(
    body: AssessStartIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    result = await db.execute(select(Challenge))
    all_ch = result.scalars().all()
    stack_lc = body.stack.lower()
    filtered = [c for c in all_ch if stack_lc in (c.title + c.prompt).lower()]
    pool = filtered if len(filtered) >= 5 else all_ch
    chosen = random.sample(list(pool), min(5, len(pool)))
    return [ChallengeOut.model_validate(c) for c in chosen]


@router.post("/submit", response_model=DiagnosticReport)
async def submit_assessment(
    body: AssessSubmitIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    result = await assess_skills(body.stack, body.attempts)
    score = result.get("score", 50.0)
    weak = result.get("weak_skills", [])
    assessment = Assessment(
        user_id=user.id,
        stack=body.stack,
        score_json=json.dumps({"score": score, "weak_skills": weak}),
    )
    db.add(assessment)
    await db.commit()
    await db.refresh(assessment)
    return DiagnosticReport(score=score, weak_skills=weak, assessment_id=assessment.id)
