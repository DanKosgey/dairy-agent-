"""
Production Database Service for DairyChain Pro
Handles both Supabase PostgreSQL and memory database operations
"""

import os
import uuid
from datetime import datetime
from typing import Dict, List, Optional, Any
import logging
from supabase import create_client, Client
from memory_db import memory_db
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

class DatabaseService:
    """Production database service with dual storage support"""
    
    def __init__(self):
        self.use_production = os.environ.get("USE_PRODUCTION_DB", "true").lower() == "true"
        
        # Initialize Supabase client
        self.supabase_url = os.environ.get("SUPABASE_URL")
        self.supabase_key = os.environ.get("SUPABASE_KEY") 
        
        self.supabase: Optional[Client] = None
        if self.supabase_url and self.supabase_key:
            try:
                self.supabase = create_client(self.supabase_url, self.supabase_key)
                logger.info("Supabase client initialized successfully")
            except Exception as e:
                logger.error(f"Failed to initialize Supabase client: {e}")
                self.use_production = False
        else:
            logger.warning("Supabase credentials not found, using memory database")
            self.use_production = False
        
        logger.info(f"Database service initialized - Production mode: {self.use_production}")

    async def health_check(self) -> Dict[str, Any]:
        """Check database health"""
        if self.use_production and self.supabase:
            try:
                # Test Supabase connection
                result = self.supabase.table('users').select("count").limit(1).execute()
                return {
                    "status": "healthy", 
                    "database": "supabase", 
                    "production": True,
                    "tables_accessible": True
                }
            except Exception as e:
                logger.error(f"Supabase health check failed: {e}")
                # Fall back to memory database
                memory_health = await memory_db.health_check()
                return {
                    "status": "degraded",
                    "database": "memory_fallback", 
                    "production": False,
                    "error": str(e),
                    "fallback": memory_health
                }
        else:
            # Use memory database
            memory_health = await memory_db.health_check()
            return {
                "status": memory_health["status"],
                "database": "memory", 
                "production": False,
                **memory_health
            }

    # ===================
    # USER OPERATIONS
    # ===================
    
    async def create_user(self, user_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Create a new user"""
        try:
            if self.use_production and self.supabase:
                # Supabase operation
                result = self.supabase.table('users').insert(user_data).execute()
                if result.data:
                    logger.info(f"User created in Supabase: {user_data['username']}")
                    return result.data[0]
                else:
                    logger.error(f"Failed to create user in Supabase: {result}")
                    return None
            else:
                # Memory database fallback
                return await memory_db.create_user(user_data)
        except Exception as e:
            logger.error(f"Error creating user: {e}")
            return None

    async def get_user_by_username(self, username: str) -> Optional[Dict[str, Any]]:
        """Get user by username or email"""
        try:
            if self.use_production and self.supabase:
                # Supabase operation
                result = self.supabase.table('users').select("*").or_(
                    f"username.eq.{username},email.eq.{username}"
                ).execute()
                if result.data:
                    return result.data[0]
                # If no data found in Supabase, fall back to memory
                logger.warning(f"User {username} not found in Supabase, falling back to memory database")
                return await memory_db.get_user_by_username(username)
            else:
                # Memory database fallback
                return await memory_db.get_user_by_username(username)
        except Exception as e:
            logger.error(f"Error getting user by username from Supabase: {e}, falling back to memory database")
            # Fall back to memory database on any error
            try:
                return await memory_db.get_user_by_username(username)
            except Exception as e2:
                logger.error(f"Error getting user from memory database: {e2}")
                return None

    async def get_user_by_id(self, user_id: str) -> Optional[Dict[str, Any]]:
        """Get user by ID"""
        try:
            if self.use_production and self.supabase:
                # Supabase operation
                result = self.supabase.table('users').select("*").eq('id', user_id).execute()
                if result.data:
                    return result.data[0]
                return None
            else:
                # Memory database fallback
                return await memory_db.get_user_by_id(user_id)
        except Exception as e:
            logger.error(f"Error getting user by ID: {e}")
            return None

    # ===================
    # FARMER OPERATIONS
    # ===================
    
    async def create_farmer(self, farmer_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Create a new farmer"""
        try:
            if self.use_production and self.supabase:
                # Generate QR code if not provided
                if 'qr_code' not in farmer_data:
                    farmer_data['qr_code'] = f"DC_F_{str(uuid.uuid4())[:8]}_2024"
                
                result = self.supabase.table('farmers').insert(farmer_data).execute()
                if result.data:
                    logger.info(f"Farmer created in Supabase: {farmer_data['name']}")
                    return result.data[0]
                return None
            else:
                # Memory database fallback (extend memory_db if needed)
                return {"error": "Farmer operations not implemented in memory database"}
        except Exception as e:
            logger.error(f"Error creating farmer: {e}")
            return None

    async def get_farmers(self, limit: int = 100, offset: int = 0) -> List[Dict[str, Any]]:
        """Get list of farmers"""
        try:
            if self.use_production and self.supabase:
                result = self.supabase.table('farmers').select("*").limit(limit).offset(offset).execute()
                return result.data if result.data else []
            else:
                # Return empty list for memory database
                return []
        except Exception as e:
            logger.error(f"Error getting farmers: {e}")
            return []

    async def get_farmer_by_id(self, farmer_id: str) -> Optional[Dict[str, Any]]:
        """Get farmer by ID"""
        try:
            if self.use_production and self.supabase:
                result = self.supabase.table('farmers').select("*").eq('id', farmer_id).execute()
                if result.data:
                    return result.data[0]
                return None
            else:
                return None
        except Exception as e:
            logger.error(f"Error getting farmer by ID: {e}")
            return None

    async def update_farmer_kyc_status(self, farmer_id: str, status: str, reason: str = None) -> bool:
        """Update farmer KYC status"""
        try:
            if self.use_production and self.supabase:
                update_data = {"kyc_status": status}
                if status == "approved":
                    update_data["approved_at"] = datetime.utcnow().isoformat()
                elif status == "rejected" and reason:
                    update_data["rejected_reason"] = reason
                
                result = self.supabase.table('farmers').update(update_data).eq('id', farmer_id).execute()
                return bool(result.data)
            else:
                return False
        except Exception as e:
            logger.error(f"Error updating farmer KYC status: {e}")
            return False

    # ===================
    # COLLECTION OPERATIONS
    # ===================
    
    async def create_collection(self, collection_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Create a new milk collection record"""
        try:
            if self.use_production and self.supabase:
                # Generate transaction hash for blockchain simulation
                if 'tx_hash' not in collection_data:
                    collection_data['tx_hash'] = f"0x{uuid.uuid4().hex[:64]}"
                
                result = self.supabase.table('collections').insert(collection_data).execute()
                if result.data:
                    logger.info(f"Collection created in Supabase: {collection_data['liters']} liters")
                    return result.data[0]
                return None
            else:
                return {"error": "Collection operations not implemented in memory database"}
        except Exception as e:
            logger.error(f"Error creating collection: {e}")
            return None

    async def get_collections(self, limit: int = 100, offset: int = 0, farmer_id: str = None) -> List[Dict[str, Any]]:
        """Get milk collection records"""
        try:
            if self.use_production and self.supabase:
                query = self.supabase.table('collections').select("""
                    *,
                    farmers!inner(name),
                    staff!inner(name)
                """)
                
                if farmer_id:
                    query = query.eq('farmer_id', farmer_id)
                
                result = query.limit(limit).offset(offset).order('timestamp', desc=True).execute()
                return result.data if result.data else []
            else:
                return []
        except Exception as e:
            logger.error(f"Error getting collections: {e}")
            return []

    # ===================
    # STAFF OPERATIONS  
    # ===================
    
    async def create_staff(self, staff_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Create a new staff member"""
        try:
            if self.use_production and self.supabase:
                result = self.supabase.table('staff').insert(staff_data).execute()
                if result.data:
                    logger.info(f"Staff created in Supabase: {staff_data['name']}")
                    return result.data[0]
                return None
            else:
                return {"error": "Staff operations not implemented in memory database"}
        except Exception as e:
            logger.error(f"Error creating staff: {e}")
            return None

    async def get_staff(self, limit: int = 100) -> List[Dict[str, Any]]:
        """Get staff members"""
        try:
            if self.use_production and self.supabase:
                result = self.supabase.table('staff').select("*").limit(limit).execute()
                return result.data if result.data else []
            else:
                return []
        except Exception as e:
            logger.error(f"Error getting staff: {e}")
            return []

    # ===================
    # COW OPERATIONS
    # ===================
    
    async def create_cow(self, cow_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Create a new cow record"""
        try:
            if self.use_production and self.supabase:
                result = self.supabase.table('cows').insert(cow_data).execute()
                if result.data:
                    logger.info(f"Cow created in Supabase: {cow_data['breed']}")
                    return result.data[0]
                return None
            else:
                return {"error": "Cow operations not implemented in memory database"}
        except Exception as e:
            logger.error(f"Error creating cow: {e}")
            return None

    async def get_cows(self, farmer_id: str = None) -> List[Dict[str, Any]]:
        """Get cows, optionally filtered by farmer"""
        try:
            if self.use_production and self.supabase:
                query = self.supabase.table('cows').select("*")
                if farmer_id:
                    query = query.eq('farmer_id', farmer_id)
                
                result = query.execute()
                return result.data if result.data else []
            else:
                return []
        except Exception as e:
            logger.error(f"Error getting cows: {e}")
            return []

    # ===================
    # STATUS CHECK OPERATIONS (KEEP EXISTING)
    # ===================
    
    async def create_status_check(self, client_name: str) -> Optional[Dict[str, Any]]:
        """Create a status check record"""
        try:
            if self.use_production and self.supabase:
                result = self.supabase.table('status_checks').insert({
                    "client_name": client_name
                }).execute()
                if result.data:
                    return result.data[0]
                return None
            else:
                # Fall back to memory database
                return await memory_db.create_status_check(client_name)
        except Exception as e:
            logger.error(f"Error creating status check: {e}")
            return None

    async def get_status_checks(self, limit: int = 1000) -> List[Dict[str, Any]]:
        """Get status check records"""
        try:
            if self.use_production and self.supabase:
                result = self.supabase.table('status_checks').select("*").limit(limit).execute()
                return result.data if result.data else []
            else:
                # Fall back to memory database
                return await memory_db.get_status_checks(limit)
        except Exception as e:
            logger.error(f"Error getting status checks: {e}")
            return []

    # ===================
    # ANALYTICS OPERATIONS
    # ===================
    
    async def get_dashboard_stats(self) -> Dict[str, Any]:
        """Get dashboard statistics"""
        try:
            if self.use_production and self.supabase:
                # Get counts and aggregates
                farmers_count = self.supabase.table('farmers').select("id", count="exact").execute()
                active_farmers = self.supabase.table('farmers').select("id", count="exact").eq('kyc_status', 'approved').execute()
                pending_kyc = self.supabase.table('farmers').select("id", count="exact").eq('kyc_status', 'pending').execute()
                
                # Today's collections
                today = datetime.utcnow().date()
                collections_today = self.supabase.table('collections').select("liters").gte('timestamp', today.isoformat()).execute()
                
                total_liters_today = sum(float(c.get('liters', 0)) for c in (collections_today.data or []))
                collections_count_today = len(collections_today.data or [])
                
                return {
                    "total_farmers": farmers_count.count or 0,
                    "active_farmers": active_farmers.count or 0,
                    "pending_kyc": pending_kyc.count or 0,
                    "today_collections": collections_count_today,
                    "today_liters": total_liters_today,
                    "week_liters": 0,  # TODO: Calculate weekly stats
                    "month_liters": 0,  # TODO: Calculate monthly stats  
                    "total_revenue": 0,  # TODO: Calculate from collections
                    "avg_quality": 4.6,  # TODO: Calculate from collection quality grades
                    "production": True
                }
            else:
                # Return basic stats for memory database
                return {
                    "total_farmers": 0,
                    "active_farmers": 0, 
                    "pending_kyc": 0,
                    "today_collections": 0,
                    "today_liters": 0,
                    "week_liters": 0,
                    "month_liters": 0,
                    "total_revenue": 0,
                    "avg_quality": 0,
                    "production": False
                }
        except Exception as e:
            logger.error(f"Error getting dashboard stats: {e}")
            return {"error": str(e)}

# Global database service instance
db_service = DatabaseService()