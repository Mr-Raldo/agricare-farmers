import os
import base64
import json
import httpx
from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AgriCare Crop Disease API")

SUPABASE_URL = os.getenv("SUPABASE_URL", "").rstrip("/")
SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")

def _supa_headers():
    return {
        "apikey": SUPABASE_SERVICE_ROLE_KEY,
        "Authorization": f"Bearer {SUPABASE_SERVICE_ROLE_KEY}",
        "Content-Type": "application/json",
    }

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

AZURE_ENDPOINT = os.getenv("AZURE_OPENAI_ENDPOINT", "").rstrip("/")
AZURE_KEY = os.getenv("AZURE_OPENAI_KEY", "")
AZURE_DEPLOYMENT = os.getenv("AZURE_OPENAI_DEPLOYMENT", "gpt-4-1-mini")
AZURE_API_VERSION = os.getenv("AZURE_OPENAI_API_VERSION", "2024-12-01-preview")

AZURE_CHAT_URL = (
    f"{AZURE_ENDPOINT}/openai/deployments/{AZURE_DEPLOYMENT}"
    f"/chat/completions?api-version={AZURE_API_VERSION}"
)

SYSTEM_PROMPT = """You are an expert agricultural pathologist specializing in tobacco and tomato crop diseases.
When given an image of a crop, analyze it and return ONLY a valid JSON object (no markdown, no extra text) with these exact fields:
{
  "diseaseName": "string - full disease name",
  "confidence": number between 0 and 100,
  "severity": "low" | "medium" | "high",
  "treatment": "string - specific treatment steps",
  "fertilizer": "string - fertilizer guidance",
  "irrigation": "string - irrigation recommendations",
  "pestControl": "string - pest management advice",
  "preventiveAdvice": "string - preventive measures for future crops"
}
If the image does not show a plant or crop, still return the JSON but set diseaseName to "No Plant Detected" and confidence to 0."""


class DiagnosisData(BaseModel):
    diseaseName: str
    confidence: int
    severity: str
    treatment: str
    fertilizer: str
    irrigation: str
    pestControl: str
    preventiveAdvice: str


class LoginRequest(BaseModel):
    email: str
    password: str


class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str
    role: str = "farmer"


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/api/auth/register")
async def auth_register(req: RegisterRequest):
    if not SUPABASE_URL or not SUPABASE_SERVICE_ROLE_KEY:
        raise HTTPException(status_code=500, detail="Supabase not configured")

    async with httpx.AsyncClient(timeout=20.0) as client:
        # Use admin API so email is auto-confirmed (no verification email needed)
        create_res = await client.post(
            f"{SUPABASE_URL}/auth/v1/admin/users",
            headers=_supa_headers(),
            json={
                "email": req.email,
                "password": req.password,
                "email_confirm": True,
                "user_metadata": {"name": req.name, "role": req.role},
            },
        )

        if create_res.status_code not in (200, 201):
            body = create_res.json()
            msg = body.get("msg") or body.get("message") or body.get("error_description") or "Registration failed"
            raise HTTPException(status_code=400, detail=msg)

        user_data = create_res.json()

        # Sign in immediately to return an access token
        token_res = await client.post(
            f"{SUPABASE_URL}/auth/v1/token?grant_type=password",
            headers=_supa_headers(),
            json={"email": req.email, "password": req.password},
        )

    access_token = token_res.json().get("access_token") if token_res.status_code == 200 else None
    meta = user_data.get("user_metadata", {})
    return {
        "access_token": access_token,
        "user": {
            "id": user_data["id"],
            "email": user_data["email"],
            "name": meta.get("name", req.name),
            "role": meta.get("role", req.role),
        },
    }


@app.post("/api/auth/login")
async def auth_login(req: LoginRequest):
    if not SUPABASE_URL or not SUPABASE_SERVICE_ROLE_KEY:
        raise HTTPException(status_code=500, detail="Supabase not configured")

    async with httpx.AsyncClient(timeout=20.0) as client:
        res = await client.post(
            f"{SUPABASE_URL}/auth/v1/token?grant_type=password",
            headers=_supa_headers(),
            json={"email": req.email, "password": req.password},
        )

    if res.status_code != 200:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    data = res.json()
    user = data.get("user", {})
    meta = user.get("user_metadata", {})
    return {
        "access_token": data.get("access_token"),
        "user": {
            "id": user.get("id"),
            "email": user.get("email"),
            "name": meta.get("name", user.get("email", "").split("@")[0]),
            "role": meta.get("role", "farmer"),
        },
    }


@app.post("/api/diagnose", response_model=DiagnosisData)
async def diagnose(
    image: UploadFile = File(...),
    crop_type: str = Form(...),
    symptoms: str = Form(""),
    location: str = Form(""),
):
    if not AZURE_KEY or not AZURE_ENDPOINT:
        raise HTTPException(status_code=500, detail="Azure OpenAI credentials not configured")

    image_bytes = await image.read()
    if len(image_bytes) > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Image too large (max 10MB)")

    content_type = image.content_type or "image/jpeg"
    b64_image = base64.b64encode(image_bytes).decode("utf-8")

    user_content = [
        {
            "type": "text",
            "text": (
                f"Crop type: {crop_type}.\n"
                + (f"Observed symptoms: {symptoms}\n" if symptoms else "")
                + (f"Location: {location}\n" if location else "")
                + "Analyze this crop image and diagnose any disease present."
            ),
        },
        {
            "type": "image_url",
            "image_url": {"url": f"data:{content_type};base64,{b64_image}"},
        },
    ]

    payload = {
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_content},
        ],
        "max_tokens": 800,
        "temperature": 0.2,
    }

    headers = {
        "api-key": AZURE_KEY,
        "Content-Type": "application/json",
    }

    async with httpx.AsyncClient(timeout=60.0) as client:
        response = await client.post(AZURE_CHAT_URL, json=payload, headers=headers)

    if response.status_code != 200:
        raise HTTPException(
            status_code=502,
            detail=f"Azure OpenAI error {response.status_code}: {response.text[:300]}",
        )

    data = response.json()
    raw_text = data["choices"][0]["message"]["content"].strip()

    # Strip markdown code fences if present
    if raw_text.startswith("```"):
        raw_text = raw_text.split("```")[1]
        if raw_text.startswith("json"):
            raw_text = raw_text[4:]
        raw_text = raw_text.strip()

    try:
        result = json.loads(raw_text)
    except json.JSONDecodeError:
        raise HTTPException(status_code=502, detail="Invalid JSON from AI model")

    # Normalize fields
    result["confidence"] = int(result.get("confidence", 0))
    result["severity"] = result.get("severity", "low").lower()
    if result["severity"] not in ("low", "medium", "high"):
        result["severity"] = "low"

    return DiagnosisData(**result)
