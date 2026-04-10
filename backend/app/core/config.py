from pydantic_settings import BaseSettings
import secrets

class Settings(BaseSettings):
    PROJECT_NAME: str = "DermaAI"
    SQLALCHEMY_DATABASE_URI: str = "sqlite:///./dermaai.db"
    
    SECRET_KEY: str = secrets.token_urlsafe(32) # In production, set this from env vars
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7 # 7 days
    
settings = Settings()
