from pathlib import Path
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from fastapi import FastAPI, Depends, HTTPException, status, Response
from sqlalchemy.orm import Session
from typing import List, Optional
from database import SessionLocal
from models import User
from schemas import (
    RegisterCreate, RegisterOut, LoginCreate, LoginOut, PasswordChange
)
from auth import hash_password, verify_password

app = FastAPI()

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"

app.mount(
    "/static",
    StaticFiles(directory=FRONTEND_DIR),
    name="static"
)

@app.get("/")
def home():
    return FileResponse(FRONTEND_DIR / "index.html")


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/register", response_model=RegisterOut, status_code=status.HTTP_201_CREATED)
def register(user_data: RegisterCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed = hash_password(user_data.password_signup)

    new_user = User(
        firstname=user_data.firstname,
        lastname=user_data.lastname,
        email=user_data.email,
        password_hash=hashed,
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@app.post("/login", response_model=LoginOut)
def login(credentials: LoginCreate, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == credentials.emaillogin).first()
    if user is None:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    if not verify_password(credentials.passwordlogin, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    return user

@app.put("/users/{user_email}/password", status_code=status.HTTP_200_OK, response_model=RegisterOut)
def update_password(newinfo: PasswordChange, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == newinfo.email).first()
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    # if not verify_password(old_password, user.password_hash):
    #     raise HTTPException(status_code=401, detail="Invalid password")

    hashed_password = hash_password(newinfo.newpwd)
    setattr(user, "password_hash", hashed_password)

    db.commit()
    db.refresh(user)
    return user
