from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from api.database import get_db
from api.models import User, LearningPath
from api.schemas import LearningPathOut
from api.auth import get_current_user

router = APIRouter(prefix="/api/learn", tags=["learn"])


@router.get("/paths", response_model=list[LearningPathOut])
async def get_paths(
    db: AsyncSession = Depends(get_db),
    user: User = Depends(get_current_user),
):
    result = await db.execute(select(LearningPath))
    paths = result.scalars().all()
    return [LearningPathOut.model_validate(p) for p in paths]
