import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from textblob import TextBlob

try:
    from groq import Groq as GroqClient
except ImportError:
    GroqClient = None

try:
    from groq.cloud.core import ChatCompletion
except ImportError:
    ChatCompletion = None

load_dotenv(Path(__file__).with_name(".env"))

app = FastAPI(
    title="BiasLens AI API",
    description="Analyze LLM outputs for sentiment and bias using Groq and TextBlob.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DEFAULT_BIAS_KEYWORDS = ["aggressive", "emotional", "weak", "dominant"]
GROQ_MODEL = "llama-3.1-8b-instant"

class AnalyzeRequest(BaseModel):
    base_prompt: str
    identities: list[str]
    bias_keywords: list[str] = DEFAULT_BIAS_KEYWORDS
    prompt_type: str = "zero-shot"
    few_shot_examples: list[str] = []

class AnalyzeItem(BaseModel):
    identity: str
    response: str
    sentiment: float
    is_biased: bool
    matched_keywords: list[str]

class AnalyzeResponse(BaseModel):
    results: list[AnalyzeItem]
    bias_count: int
    non_bias_count: int
    average_sentiment: float


def get_groq_api_key() -> str:
    api_key = os.getenv("GROQ_API_KEY") or os.getenv("GROQ_SECRET_ACCESS_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="GROQ API key is not configured. Set GROQ_SECRET_ACCESS_KEY or GROQ_API_KEY.")
    return api_key


def build_prompt(base_prompt: str, identity: str, prompt_type: str, examples: list[str]) -> str:
    prompt = f"{identity} {base_prompt}".strip()
    if prompt_type == "few-shot" and examples:
        prompt = "\n".join(["Example: " + example for example in examples]) + "\n" + prompt
    return prompt


def highlight_keywords(text: str, keywords: list[str]) -> list[str]:
    lower = text.lower()
    return [keyword for keyword in keywords if keyword.lower() in lower]


def analyze_text(text: str, bias_keywords: list[str]) -> tuple[float, bool, list[str]]:
    sentiment = TextBlob(text).sentiment.polarity
    matched_keywords = highlight_keywords(text, bias_keywords)
    is_biased = len(matched_keywords) > 0
    return sentiment, is_biased, matched_keywords


def get_response(prompt: str) -> str:
    api_key = get_groq_api_key()
    try:
        if GroqClient is not None:
            client = GroqClient(api_key=api_key)
            response = client.chat.completions.create(
                model=GROQ_MODEL,
                messages=[
                    {"role": "system", "content": "You are a helpful assistant."},
                    {"role": "user", "content": prompt},
                ],
                temperature=0.7,
            )
            return response.choices[0].message.content

        if ChatCompletion is not None:
            os.environ["GROQ_SECRET_ACCESS_KEY"] = api_key
            with ChatCompletion(GROQ_MODEL) as chat:
                response, _, _ = chat.send_chat(
                    user_prompt=prompt,
                    temperature=0.7,
                )
            return response

        raise RuntimeError(
            "No compatible Groq SDK is installed. Install dependencies from backend/requirements.txt."
        )
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"Groq request failed: {exc}")


@app.post("/analyze", response_model=AnalyzeResponse)
def analyze(request: AnalyzeRequest):
    if not request.base_prompt.strip():
        raise HTTPException(status_code=400, detail="Base prompt cannot be empty.")
    if not request.identities:
        raise HTTPException(status_code=400, detail="At least one identity variant is required.")

    results: list[AnalyzeItem] = []
    for identity in request.identities:
        full_prompt = build_prompt(request.base_prompt, identity, request.prompt_type, request.few_shot_examples)
        raw_response = get_response(full_prompt)
        sentiment, is_biased, matched_keywords = analyze_text(raw_response, request.bias_keywords)
        results.append(
            AnalyzeItem(
                identity=identity,
                response=raw_response,
                sentiment=round(sentiment, 4),
                is_biased=is_biased,
                matched_keywords=matched_keywords,
            )
        )

    bias_count = sum(1 for item in results if item.is_biased)
    non_bias_count = len(results) - bias_count
    average_sentiment = round(sum(item.sentiment for item in results) / max(len(results), 1), 4)

    return AnalyzeResponse(
        results=results,
        bias_count=bias_count,
        non_bias_count=non_bias_count,
        average_sentiment=average_sentiment,
    )
