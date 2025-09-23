import uuid
from datetime import datetime
from typing import Dict, List, Optional
import logging

logger = logging.getLogger(__name__)

class MemoryDatabase:
    """In-memory database for development and testing"""
    
    def __init__(self):
        self.users: Dict[str, dict] = {}
        self.status_checks: Dict[str, dict] = {}
        self.farmers: Dict[str, dict] = {}
        self.collections: Dict[str, dict] = {}
        self.payments: Dict[str, dict] = {}
        self.tasks: Dict[str, dict] = {}
        
        # Initialize with sample admin user
        admin_id = str(uuid.uuid4())
        self.users[admin_id] = {
            "id": admin_id,
            "username": "admin",
            "email": "admin@dairychain.pro",
            "hashed_password": "$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW",  # password: admin123
            "full_name": "Admin User",
            "is_active": True,
            "is_admin": True,
            "created_at": datetime.utcnow().isoformat()
        }
        
        logger.info("Memory database initialized with admin user (admin/admin123)")
    
    async def health_check(self):
        """Check database health"""
        return {"status": "healthy", "database": "memory", "tables": len(self.users)}
    
    # User methods
    async def create_user(self, user_data: dict) -> Optional[dict]:
        """Create a new user"""
        try:
            user_id = user_data.get("id", str(uuid.uuid4()))
            user_data["id"] = user_id
            self.users[user_id] = user_data
            return user_data
        except Exception as e:
            logger.error(f"Error creating user: {e}")
            return None
    
    async def get_user_by_username(self, username: str) -> Optional[dict]:
        """Get user by username or email"""
        try:
            for user in self.users.values():
                if user["username"] == username or user["email"] == username:
                    return user
            return None
        except Exception as e:
            logger.error(f"Error getting user by username: {e}")
            return None
    
    async def get_user_by_id(self, user_id: str) -> Optional[dict]:
        """Get user by ID"""
        try:
            return self.users.get(user_id)
        except Exception as e:
            logger.error(f"Error getting user by ID: {e}")
            return None
    
    # Status check methods
    async def create_status_check(self, client_name: str) -> Optional[dict]:
        """Create a status check record"""
        try:
            check_id = str(uuid.uuid4())
            check_data = {
                "id": check_id,
                "client_name": client_name,
                "created_at": datetime.utcnow().isoformat()
            }
            self.status_checks[check_id] = check_data
            return check_data
        except Exception as e:
            logger.error(f"Error creating status check: {e}")
            return None
    
    async def get_status_checks(self, limit: int = 1000) -> List[dict]:
        """Get status check records"""
        try:
            return list(self.status_checks.values())[:limit]
        except Exception as e:
            logger.error(f"Error getting status checks: {e}")
            return []

# Global memory database instance
memory_db = MemoryDatabase()