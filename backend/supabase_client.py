import os
from supabase import create_client, Client
from dotenv import load_dotenv
import logging

load_dotenv()

logger = logging.getLogger(__name__)

# Supabase configuration
SUPABASE_URL = "https://manrkcuhthlewyqcagas.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hbnJrY3VodGhsZXd5cWNhZ2FzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2MTY2MDAsImV4cCI6MjA3NDE5MjYwMH0.z1VXHrhQlB3aU9ewOmSWpa3vjFIWcnPwhs7bzMwj5F8"

class SupabaseManager:
    def __init__(self):
        try:
            self.client: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
            logger.info("Supabase client initialized successfully")
        except Exception as e:
            logger.error(f"Failed to initialize Supabase client: {e}")
            self.client = None

    async def health_check(self):
        """Check Supabase connectivity"""
        try:
            # Try a simple query to test connection
            result = self.client.table('status_checks').select("count").limit(1).execute()
            return {"status": "healthy", "database": "connected"}
        except Exception as e:
            logger.error(f"Supabase health check failed: {e}")
            return {"status": "unhealthy", "error": str(e)}

    async def create_status_check(self, client_name: str):
        """Create a status check record"""
        try:
            result = self.client.table('status_checks').insert({
                "client_name": client_name
            }).execute()
            return result.data[0] if result.data else None
        except Exception as e:
            logger.error(f"Error creating status check: {e}")
            return None

    async def get_status_checks(self, limit: int = 1000):
        """Get status check records"""
        try:
            result = self.client.table('status_checks').select("*").limit(limit).execute()
            return result.data if result.data else []
        except Exception as e:
            logger.error(f"Error getting status checks: {e}")
            return []

    async def create_user(self, user_data: dict):
        """Create a user record"""
        try:
            result = self.client.table('users').insert(user_data).execute()
            return result.data[0] if result.data else None
        except Exception as e:
            logger.error(f"Error creating user: {e}")
            return None

    async def get_user_by_username(self, username: str):
        """Get user by username or email"""
        try:
            result = self.client.table('users').select("*").or_(
                f"username.eq.{username},email.eq.{username}"
            ).execute()
            return result.data[0] if result.data else None
        except Exception as e:
            logger.error(f"Error getting user: {e}")
            return None

    async def get_user_by_id(self, user_id: str):
        """Get user by ID"""
        try:
            result = self.client.table('users').select("*").eq('id', user_id).execute()
            return result.data[0] if result.data else None
        except Exception as e:
            logger.error(f"Error getting user by ID: {e}")
            return None

# Global Supabase manager instance
supabase_manager = SupabaseManager()