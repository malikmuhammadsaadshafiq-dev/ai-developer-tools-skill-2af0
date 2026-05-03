import json
import asyncio
import os
from openai import AsyncOpenAI

_client = AsyncOpenAI(
    api_key=os.getenv("NVIDIA_API_KEY", ""),
    base_url=os.getenv("NVIDIA_BASE_URL", "https://integrate.api.nvidia.com/v1"),
    timeout=300.0,
)
_MODEL = os.getenv("NVIDIA_MODEL", "nvidia/kimi-k2-instruct")


def _extract_json(text: str) -> dict:
    start, end = text.find("{"), text.rfind("}") + 1
    if start >= 0 and end > start:
        return json.loads(text[start:end])
    return {}


async def _chat(messages: list[dict], max_tokens: int = 512) -> str:
    for attempt in range(2):
        try:
            resp = await _client.chat.completions.create(
                model=_MODEL, messages=messages, temperature=0.2, max_tokens=max_tokens,
            )
            return resp.choices[0].message.content or ""
        except Exception:
            if attempt == 0:
                await asyncio.sleep(60)
    return ""


async def grade_submission(prompt: str, solution: str, code: str) -> dict:
    """Returns {"passed": bool, "feedback": str}"""
    sys_msg = (
        "You are a code reviewer. Given a challenge, reference solution, and student code, "
        'return JSON {"passed": bool, "feedback": str}. Be concise.'
    )
    user_msg = f"Challenge:\n{prompt}\n\nReference:\n{solution}\n\nSubmission:\n{code}"
    text = await _chat([{"role": "system", "content": sys_msg}, {"role": "user", "content": user_msg}])
    try:
        result = _extract_json(text)
        return {"passed": bool(result.get("passed", False)), "feedback": str(result.get("feedback", ""))}
    except Exception:
        return {"passed": False, "feedback": "Grading unavailable. Please try again."}


async def get_hint(prompt: str, starter: str) -> str:
    """Returns a short hint string."""
    sys_msg = "You are a coding tutor. Give a 2-3 sentence hint without revealing the full solution."
    user_msg = f"Challenge:\n{prompt}\n\nStarter:\n{starter}"
    text = await _chat(
        [{"role": "system", "content": sys_msg}, {"role": "user", "content": user_msg}], max_tokens=200
    )
    return text or "Think about edge cases and the simplest approach."


async def assess_skills(stack: str, attempts: list[dict]) -> dict:
    """Returns {"score": float, "weak_skills": list[str]}"""
    sys_msg = (
        "You are a skill assessor. Given stack + attempt results, "
        'return JSON {"score": float 0-100, "weak_skills": ["skill.category"]}.'
    )
    user_msg = f"Stack: {stack}\nAttempts: {json.dumps(attempts[:10])}"
    text = await _chat([{"role": "system", "content": sys_msg}, {"role": "user", "content": user_msg}])
    try:
        result = _extract_json(text)
        return {"score": float(result.get("score", 50.0)), "weak_skills": list(result.get("weak_skills", []))}
    except Exception:
        return {"score": 50.0, "weak_skills": []}
