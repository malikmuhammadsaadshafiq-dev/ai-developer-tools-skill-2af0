from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Any


class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    email: str
    current_streak: int
    longest_streak: int
    created_at: datetime
    model_config = {"from_attributes": True}


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class ChallengeOut(BaseModel):
    id: int
    title: str
    prompt: str
    starter_code: str
    difficulty: str
    hint: str
    model_config = {"from_attributes": True}


class AttemptIn(BaseModel):
    code_submitted: str
    used_hint: bool = False
    time_seconds: float = 0.0


class AttemptOut(BaseModel):
    id: int
    challenge_id: int
    passed: bool
    ai_feedback: str
    used_hint: bool
    time_seconds: float
    created_at: datetime
    model_config = {"from_attributes": True}


class AssessStartIn(BaseModel):
    stack: str


class AssessSubmitIn(BaseModel):
    stack: str
    attempts: list[dict[str, Any]]


class DiagnosticReport(BaseModel):
    score: float
    weak_skills: list[str]
    assessment_id: int


class LearningPathOut(BaseModel):
    id: int
    title: str
    topic: str
    lessons_json: str
    model_config = {"from_attributes": True}


class DashboardOut(BaseModel):
    current_streak: int
    longest_streak: int
    weak_areas: list[str]
    radar: dict[str, float]
    recent_attempts: list[AttemptOut]
