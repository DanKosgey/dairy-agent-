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
            "hashed_password": "$2b$12$iW8bQHofMIrkWlzwziaAG.8e2am32XhMYFRIyONx5/CZ7whqHhKki",  # password: admin123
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
    
    # Farmer methods
    async def create_farmer(self, farmer_data: dict) -> Optional[dict]:
        """Create a new farmer"""
        try:
            farmer_id = farmer_data.get("id", str(uuid.uuid4()))
            farmer_data["id"] = farmer_id
            farmer_data["kyc_status"] = farmer_data.get("kyc_status", "pending")
            farmer_data["card_issued"] = farmer_data.get("card_issued", False)
            farmer_data["qr_code"] = farmer_data.get("qr_code", f"DC_F_{str(uuid.uuid4())[:8]}_2024")
            self.farmers[farmer_id] = farmer_data
            return farmer_data
        except Exception as e:
            logger.error(f"Error creating farmer: {e}")
            return None
    
    async def get_farmers(self, limit: int = 100, offset: int = 0) -> List[dict]:
        """Get list of farmers"""
        try:
            farmers_list = list(self.farmers.values())
            return farmers_list[offset:offset + limit]
        except Exception as e:
            logger.error(f"Error getting farmers: {e}")
            return []
    
    async def get_farmer_by_id(self, farmer_id: str) -> Optional[dict]:
        """Get farmer by ID"""
        try:
            return self.farmers.get(farmer_id)
        except Exception as e:
            logger.error(f"Error getting farmer by ID: {e}")
            return None
    
    async def update_farmer_kyc_status(self, farmer_id: str, status: str, reason: str = None) -> bool:
        """Update farmer KYC status"""
        try:
            if farmer_id in self.farmers:
                self.farmers[farmer_id]["kyc_status"] = status
                if status == "approved":
                    self.farmers[farmer_id]["approved_at"] = datetime.utcnow().isoformat()
                elif status == "rejected" and reason:
                    self.farmers[farmer_id]["rejected_reason"] = reason
                return True
            return False
        except Exception as e:
            logger.error(f"Error updating farmer KYC status: {e}")
            return False
    
    # Collection methods
    async def create_collection(self, collection_data: dict) -> Optional[dict]:
        """Create a new collection"""
        try:
            collection_id = collection_data.get("id", str(uuid.uuid4()))
            collection_data["id"] = collection_id
            collection_data["tx_hash"] = collection_data.get("tx_hash", f"0x{uuid.uuid4().hex[:64]}")
            self.collections[collection_id] = collection_data
            return collection_data
        except Exception as e:
            logger.error(f"Error creating collection: {e}")
            return None
    
    async def get_collections(self, limit: int = 100, offset: int = 0, farmer_id: str = None) -> List[dict]:
        """Get collections"""
        try:
            collections_list = list(self.collections.values())
            if farmer_id:
                collections_list = [c for c in collections_list if c.get("farmer_id") == farmer_id]
            return collections_list[offset:offset + limit]
        except Exception as e:
            logger.error(f"Error getting collections: {e}")
            return []
    
    # Staff methods
    async def create_staff(self, staff_data: dict) -> Optional[dict]:
        """Create a new staff member"""
        try:
            staff_id = staff_data.get("id", str(uuid.uuid4()))
            staff_data["id"] = staff_id
            # Store in farmers dict for now (simple implementation)
            self.farmers[f"staff_{staff_id}"] = staff_data
            return staff_data
        except Exception as e:
            logger.error(f"Error creating staff: {e}")
            return None
    
    async def get_staff(self, limit: int = 100) -> List[dict]:
        """Get staff members"""
        try:
            # Return staff entries from farmers dict
            staff_list = [v for k, v in self.farmers.items() if k.startswith("staff_")]
            return staff_list[:limit]
        except Exception as e:
            logger.error(f"Error getting staff: {e}")
            return []
    
    # Cow methods
    async def create_cow(self, cow_data: dict) -> Optional[dict]:
        """Create a new cow"""
        try:
            cow_id = cow_data.get("id", str(uuid.uuid4()))
            cow_data["id"] = cow_id
            # Store in farmers dict for now (simple implementation)
            self.farmers[f"cow_{cow_id}"] = cow_data
            return cow_data
        except Exception as e:
            logger.error(f"Error creating cow: {e}")
            return None
    
    async def get_cows(self, farmer_id: str = None) -> List[dict]:
        """Get cows"""
        try:
            # Return cow entries from farmers dict
            cows_list = [v for k, v in self.farmers.items() if k.startswith("cow_")]
            if farmer_id:
                cows_list = [c for c in cows_list if c.get("farmer_id") == farmer_id]
            return cows_list
        except Exception as e:
            logger.error(f"Error getting cows: {e}")
            return []
    
    # Dashboard stats
    async def get_dashboard_stats(self) -> dict:
        """Get dashboard statistics"""
        try:
            farmers_list = [v for k, v in self.farmers.items() if not k.startswith(("staff_", "cow_"))]
            collections_list = list(self.collections.values())
            
            total_farmers = len(farmers_list)
            active_farmers = len([f for f in farmers_list if f.get("kyc_status") == "approved"])
            pending_kyc = len([f for f in farmers_list if f.get("kyc_status") == "pending"])
            
            today = datetime.utcnow().date()
            today_collections = [c for c in collections_list if datetime.fromisoformat(c.get("timestamp", "")).date() == today]
            today_liters = sum(float(c.get("liters", 0)) for c in today_collections)
            
            return {
                "total_farmers": total_farmers,
                "active_farmers": active_farmers,
                "pending_kyc": pending_kyc,
                "today_collections": len(today_collections),
                "today_liters": today_liters,
                "week_liters": 0,
                "month_liters": 0,
                "total_revenue": 0,
                "avg_quality": 4.5,
                "production": False  # Memory database is not production
            }
        except Exception as e:
            logger.error(f"Error getting dashboard stats: {e}")
            return {"error": str(e)}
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