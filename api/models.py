from sqlalchemy import Column, Integer, String, Boolean, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime, timezone
from api.database import Base


def _now():
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    created_at = Column(DateTime, default=_now)
    current_streak = Column(Integer, default=0)
    longest_streak = Column(Integer, default=0)
    attempts = relationship("Attempt", back_populates="user", lazy="select")
    assessments = relationship("Assessment", back_populates="user", lazy="select")


class Skill(Base):
    __tablename__ = "skills"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)
    challenges = relationship("Challenge", back_populates="skill", lazy="select")


class Assessment(Base):
    __tablename__ = "assessments"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    stack = Column(String, nullable=False)
    score_json = Column(Text, nullable=False, default="{}")
    created_at = Column(DateTime, default=_now)
    user = relationship("User", back_populates="assessments")


class Challenge(Base):
    __tablename__ = "challenges"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    prompt = Column(Text, nullable=False)
    starter_code = Column(Text, default="")
    solution = Column(Text, default="")
    difficulty = Column(String, default="medium")
    skill_id = Column(Integer, ForeignKey("skills.id"), nullable=True)
    hint = Column(Text, default="")
    skill = relationship("Skill", back_populates="challenges")
    attempts = relationship("Attempt", back_populates="challenge", lazy="select")


class Attempt(Base):
    __tablename__ = "attempts"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    challenge_id = Column(Integer, ForeignKey("challenges.id"), nullable=False)
    code_submitted = Column(Text, default="")
    passed = Column(Boolean, default=False)
    used_hint = Column(Boolean, default=False)
    ai_feedback = Column(Text, default="")
    time_seconds = Column(Float, default=0.0)
    created_at = Column(DateTime, default=_now)
    user = relationship("User", back_populates="attempts")
    challenge = relationship("Challenge", back_populates="attempts")


class LearningPath(Base):
    __tablename__ = "learning_paths"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    topic = Column(String, nullable=False)
    lessons_json = Column(Text, default="[]")
