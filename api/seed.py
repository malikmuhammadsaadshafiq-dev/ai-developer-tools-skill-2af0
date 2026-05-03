"""Seed script — run with: python -m api.seed"""
import asyncio
from sqlalchemy import select, func

from api.database import engine, SessionLocal, Base
from api.models import Skill, Challenge, LearningPath
from api.seed_data import SKILL_DEFS, CHALLENGE_DEFS, LEARNING_PATH_DEFS


async def seed():
    import api.models  # noqa: register ORM models with Base
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with SessionLocal() as db:
        # Skip if already seeded
        existing = await db.execute(select(func.count()).select_from(Skill))
        if (existing.scalar() or 0) > 0:
            print("Database already seeded — skipping.")
            return

        # Insert skills
        skill_map: dict[str, int] = {}
        for name, category in SKILL_DEFS:
            s = Skill(name=name, category=category)
            db.add(s)
            await db.flush()
            skill_map[category] = s.id

        # Insert challenges
        for title, prompt, starter, solution, diff, skill_cat, hint in CHALLENGE_DEFS:
            db.add(Challenge(
                title=title, prompt=prompt, starter_code=starter,
                solution=solution, difficulty=diff,
                skill_id=skill_map.get(skill_cat),
                hint=hint,
            ))

        # Insert learning paths
        for title, topic, lessons_json in LEARNING_PATH_DEFS:
            db.add(LearningPath(title=title, topic=topic, lessons_json=lessons_json))

        await db.commit()
        print(f"Seeded {len(SKILL_DEFS)} skills, {len(CHALLENGE_DEFS)} challenges, {len(LEARNING_PATH_DEFS)} learning paths.")


if __name__ == "__main__":
    asyncio.run(seed())
