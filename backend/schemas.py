from pydantic import BaseModel
from typing import Optional


class RegisterCreate(BaseModel):
    firstname: str
    lastname: str
    email: str
    password_signup: str
    password_confirm: str

    
class RegisterOut(BaseModel):
    firstname: str
    lastname: str
    email: str
    role: str    

    class Config:
        from_attributes = True


class LoginCreate(BaseModel):
    emaillogin: str
    passwordlogin: str


class LoginOut(BaseModel):
    firstname: str
    lastname: str
    email: str
    role: str

    class Config:
        from_attributes = True


class PasswordChange(BaseModel):
    email: str
    newpwd: str
    newpwdconfirm: str

