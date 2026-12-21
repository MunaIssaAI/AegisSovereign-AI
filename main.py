# Copyright (c) 2026 Muna Khader Issa (AegisSovereign AI). All Rights Reserved.
# CIA Triad Compliant (Confidentiality, Integrity, Availability)
# Zero Hardcoded Secrets | OWASP Top 10 & GDPR/ISO-27001 Aligned

import os
import re
import time
import hmac
import hashlib
import secrets
from pathlib import Path
from collections import defaultdict
from datetime import datetime, timedelta, timezone
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import HTMLResponse, JSONResponse, FileResponse
from pydantic import BaseModel, EmailStr, Field
import jwt

SECRET_KEY = os.getenv("AEGIS_SECRET_KEY", secrets.token_hex(32))
ALGORITHM = "HS256"
BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(
    title="AegisSovereign AI",
    docs_url=None,
    redoc_url=None,
    openapi_url=None
)

RATE_LIMIT_STORE = defaultdict(list)
MAX_REQUESTS_PER_MINUTE = 45
MAX_BODY_SIZE = 50000

@app.middleware("http")
async def security_and_availability_guard(request: Request, call_next):
    client_ip = request.client.host if request.client else "unknown"
    now_ts = time.time()
    RATE_LIMIT_STORE[client_ip] = [t for t in RATE_LIMIT_STORE[client_ip] if now_ts - t < 60]
    if len(RATE_LIMIT_STORE[client_ip]) >= MAX_REQUESTS_PER_MINUTE:
        return JSONResponse(status_code=429, content={"detail": "Rate limit exceeded. Protected by AegisSovereign Shield."})
    RATE_LIMIT_STORE[client_ip].append(now_ts)

    content_length = request.headers.get("content-length")
    if content_length and int(content_length) > MAX_BODY_SIZE:
        return JSONResponse(status_code=413, content={"detail": "Payload size exceeds security threshold."})

    response = await call_next(request)
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Referrer-Policy"] = "no-referrer"
    response.headers["Permissions-Policy"] = "geolocation=(), camera=(), payment=(), usb=()"
    response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0"
    response.headers["Strict-Transport-Security"] = "max-age=63072000; includeSubDomains; preload"
    response.headers["Content-Security-Policy"] = (
        "default-src 'self'; "
        "script-src 'self' 'unsafe-inline'; "
        "style-src 'self' 'unsafe-inline' https://googleapis.com; "
        "font-src 'self' https://gstatic.com; "
        "img-src 'self' data: https:; "
        "connect-src 'self'; "
        "frame-ancestors 'none'; "
        "base-uri 'self';"
    )
    return response
