from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from api.database import get_db
from api.models import User, Challenge, Attempt
from api.schemas import ChallengeOut, AttemptIn, AttemptOut
from api.auth import get_current_user
from api.llm import grade_submission

router = APIRouter(prefix="/api/challenges", tags=["challenges"])


@router.get("/{challenge_id}", response_model=ChallengeOut)
async def get_challenge(
    challenge_id: int,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    res = await db.execute(select(Challenge).where(Challenge.id == challenge_id))
    ch = res.scalar_one_or_none()
    if not ch:
        raise HTTPException(status_code=404, detail="Challenge not found")
    return ChallengeOut.model_validate(ch)


@router.post("/{challenge_id}/submit", response_model=AttemptOut)
async def submit_challenge(
    challenge_id: int,
    body: AttemptIn,
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    res = await db.execute(select(Challenge).where(Challenge.id == challenge_id))
    ch = res.scalar_one_or_none()
    if not ch:
        raise HTTPException(status_code=404, detail="Challenge not found")

    grade = await grade_submission(ch.prompt, ch.solution, body.code_submitted)
    passed = grade.get("passed", False)

    attempt = Attempt(
        user_id=user.id, challenge_id=challenge_id,
        code_submitted=body.code_submitted, passed=passed,
        used_hint=body.used_hint, ai_feedback=grade.get("feedback", ""),
        time_seconds=body.time_seconds,
    )
    db.add(attempt)

    if passed:
        user.current_streak += 1
        user.longest_streak = max(user.longest_streak, user.current_streak)
    else:
        user.current_streak = 0

    await db.commit()
    await db.refresh(attempt)
    return AttemptOut.model_validate(attempt)
