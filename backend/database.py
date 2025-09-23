import os
import asyncio
from sqlalchemy import create_engine, MetaData
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker, declarative_base
from sqlalchemy.pool import NullPool
import logging

logger = logging.getLogger(__name__)

# Supabase connection configuration
SUPABASE_URL = "https://manrkcuhthlewyqcagas.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hbnJrY3VodGhsZXd5cWNhZ2FzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2MTY2MDAsImV4cCI6MjA3NDE5MjYwMH0.z1VXHrhQlB3aU9ewOmSWpa3vjFIWcnPwhs7bzMwj5F8"

# Database URL for PostgreSQL connection via Supabase
DATABASE_URL = "postgresql://postgres:your_password@db.manrkcuhthlewyqcagas.supabase.co:5432/postgres"

# For async operations
ASYNC_DATABASE_URL = "postgresql+asyncpg://postgres:your_password@db.manrkcuhthlewyqcagas.supabase.co:5432/postgres"

# SQLAlchemy setup
Base = declarative_base()
metadata = MetaData()

# Engine configuration
engine = create_async_engine(
    ASYNC_DATABASE_URL,
    poolclass=NullPool,
    echo=False
)

# Session factory
async_session_factory = sessionmaker(
    engine, class_=AsyncSession, expire_on_commit=False
)

class DatabaseManager:
    def __init__(self):
        self.engine = engine
        self.session_factory = async_session_factory

    async def create_tables(self):
        """Create all database tables"""
        async with self.engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
            logger.info("Database tables created successfully")

    async def get_session(self) -> AsyncSession:
        """Get database session"""
        async with self.session_factory() as session:
            try:
                yield session
            except Exception as e:
                await session.rollback()
                logger.error(f"Database session error: {e}")
                raise
            finally:
                await session.close()

    async def health_check(self):
        """Check database connectivity"""
        try:
            async with self.session_factory() as session:
                await session.execute("SELECT 1")
                return {"status": "healthy", "database": "connected"}
        except Exception as e:
            logger.error(f"Database health check failed: {e}")
            return {"status": "unhealthy", "error": str(e)}

# Global database manager instance
db_manager = DatabaseManager()

# Dependency for FastAPI
async def get_db():
    async with async_session_factory() as session:
        try:
            yield session
        except Exception as e:
            await session.rollback()
            raise
        finally:
            await session.close()