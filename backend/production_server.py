"""
Production FastAPI Server for DairyChain Pro
Enhanced server with Supabase integration and production features
"""

from fastapi import FastAPI, APIRouter, HTTPException, status, Depends, UploadFile, File, Form
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import os
import logging
import uuid
from datetime import datetime, timedelta
from passlib.context import CryptContext
from jose import JWTError, jwt

# Import our services
from database_service import db_service
from ai_service import ai_service
from file_service import file_service

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app
app = FastAPI(title="DairyChain Pro API", version="2.0.0", description="Production Dairy Farm Management System")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# JWT Configuration
SECRET_KEY = os.environ.get("JWT_SECRET_KEY", "dairy-chain-pro-super-secret-key-2024-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# ===================
# PYDANTIC MODELS
# ===================

class StatusCheckCreate(BaseModel):
    client_name: str

class StatusCheckResponse(BaseModel):
    id: str
    client_name: str
    timestamp: datetime

class UserCreate(BaseModel):
    username: str
    email: str
    password: str
    full_name: Optional[str] = None

class UserLogin(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    id: str
    username: str
    email: str
    full_name: Optional[str]
    is_active: bool
    is_admin: bool
    created_at: datetime

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class FarmerCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    address: Optional[str] = None
    gps_latitude: Optional[float] = None
    gps_longitude: Optional[float] = None
    national_id: str

class FarmerResponse(BaseModel):
    id: str
    name: str
    phone: str
    email: Optional[str]
    address: Optional[str]
    gps_latitude: Optional[float]
    gps_longitude: Optional[float]
    national_id: str
    qr_code: Optional[str]
    kyc_status: str
    card_issued: bool
    registered_at: datetime

class CollectionCreate(BaseModel):
    farmer_id: str
    staff_id: str
    liters: float
    gps_latitude: float
    gps_longitude: float
    validation_code: str
    quality_grade: str = "A"
    temperature: Optional[float] = None
    fat_content: Optional[float] = None
    protein_content: Optional[float] = None

class CollectionResponse(BaseModel):
    id: str
    farmer_id: str
    staff_id: str
    liters: float
    gps_latitude: float
    gps_longitude: float
    photo_url: Optional[str]
    timestamp: datetime
    tx_hash: Optional[str]
    validation_code: str
    quality_grade: str
    temperature: Optional[float]
    fat_content: Optional[float]
    protein_content: Optional[float]

class StaffCreate(BaseModel):
    user_id: str
    name: str
    phone: str
    email: Optional[str] = None
    role: str = "collector"

class CowCreate(BaseModel):
    farmer_id: str
    breed: str
    birth_year: int
    is_pregnant: bool = False
    lactation_stage: str = "early"
    expected_calving_date: Optional[datetime] = None

class ChatRequest(BaseModel):
    message: str
    context: Optional[str] = None
    session_id: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
    model: str
    timestamp: datetime
    session_id: Optional[str] = None

class DashboardStats(BaseModel):
    total_farmers: int
    active_farmers: int
    pending_kyc: int
    today_collections: int
    today_liters: float
    week_liters: float
    month_liters: float
    total_revenue: float
    avg_quality: float
    production: bool = True

# ===================
# AUTHENTICATION FUNCTIONS
# ===================

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(token: str) -> Optional[dict]:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            return None
        return {"username": username}
    except JWTError:
        return None

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    token_data = verify_token(credentials.credentials)
    if token_data is None:
        raise credentials_exception
    
    username = token_data["username"]
    user = await db_service.get_user_by_username(username)
    
    if user is None:
        raise credentials_exception
    
    return user

# ===================
# API ROUTES
# ===================

@api_router.get("/")
async def root():
    return {
        "message": "DairyChain Pro API", 
        "version": "2.0.0", 
        "status": "production",
        "features": ["supabase_db", "ai_integration", "file_upload", "real_time_tracking"]
    }

@api_router.get("/health")
async def health_check():
    db_health = await db_service.health_check()
    ai_health = ai_service.get_health_status()
    
    return {
        "api": "healthy",
        "timestamp": datetime.utcnow(),
        "database": db_health,
        "ai_service": ai_health
    }

# ===================
# AUTHENTICATION ROUTES
# ===================

@api_router.post("/auth/register", response_model=UserResponse)
async def register_user(user_data: UserCreate):
    # Check if user already exists
    existing_user = await db_service.get_user_by_username(user_data.username)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username or email already registered"
        )
    
    # Create new user
    hashed_password = get_password_hash(user_data.password)
    new_user_data = {
        "id": str(uuid.uuid4()),
        "username": user_data.username,
        "email": user_data.email,
        "hashed_password": hashed_password,
        "full_name": user_data.full_name,
        "is_active": True,
        "is_admin": False,
        "created_at": datetime.utcnow().isoformat()
    }
    
    user = await db_service.create_user(new_user_data)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create user"
        )
    
    return UserResponse(**user)

@api_router.post("/auth/login", response_model=TokenResponse)
async def login_user(login_data: UserLogin):
    user = await db_service.get_user_by_username(login_data.username)
    
    if not user or not verify_password(login_data.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password"
        )
    
    access_token = create_access_token(data={"sub": user["username"]})
    
    user_response = UserResponse(
        id=user["id"],
        username=user["username"],
        email=user["email"],
        full_name=user.get("full_name"),
        is_active=user.get("is_active", True),
        is_admin=user.get("is_admin", False),
        created_at=datetime.fromisoformat(user["created_at"].replace('Z', '+00:00'))
    )
    
    return TokenResponse(access_token=access_token, user=user_response)

@api_router.get("/auth/me", response_model=UserResponse)
async def get_current_user_info(current_user = Depends(get_current_user)):
    return UserResponse(
        id=current_user["id"],
        username=current_user["username"],
        email=current_user["email"],
        full_name=current_user.get("full_name"),
        is_active=current_user.get("is_active", True),
        is_admin=current_user.get("is_admin", False),
        created_at=datetime.fromisoformat(current_user["created_at"].replace('Z', '+00:00'))
    )

# ===================
# FARMER MANAGEMENT ROUTES
# ===================

@api_router.post("/farmers", response_model=FarmerResponse)
async def create_farmer(farmer_data: FarmerCreate, current_user = Depends(get_current_user)):
    """Create a new farmer"""
    farmer_dict = farmer_data.dict()
    farmer_dict["id"] = str(uuid.uuid4())
    farmer_dict["registered_at"] = datetime.utcnow().isoformat()
    
    farmer = await db_service.create_farmer(farmer_dict)
    if not farmer:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create farmer"
        )
    
    return FarmerResponse(**farmer)

@api_router.get("/farmers", response_model=List[FarmerResponse])
async def get_farmers(limit: int = 100, offset: int = 0, current_user = Depends(get_current_user)):
    """Get list of farmers"""
    farmers = await db_service.get_farmers(limit=limit, offset=offset)
    return [FarmerResponse(**farmer) for farmer in farmers]

@api_router.get("/farmers/{farmer_id}", response_model=FarmerResponse)
async def get_farmer(farmer_id: str, current_user = Depends(get_current_user)):
    """Get farmer by ID"""
    farmer = await db_service.get_farmer_by_id(farmer_id)
    if not farmer:
        raise HTTPException(status_code=404, detail="Farmer not found")
    return FarmerResponse(**farmer)

@api_router.patch("/farmers/{farmer_id}/kyc")
async def update_farmer_kyc(
    farmer_id: str, 
    status: str, 
    reason: str = None, 
    current_user = Depends(get_current_user)
):
    """Update farmer KYC status"""
    success = await db_service.update_farmer_kyc_status(farmer_id, status, reason)
    if not success:
        raise HTTPException(status_code=404, detail="Failed to update farmer KYC")
    return {"message": "KYC status updated successfully"}

# ===================
# MILK COLLECTION ROUTES
# ===================

@api_router.post("/collections", response_model=CollectionResponse)
async def create_collection(collection_data: CollectionCreate, current_user = Depends(get_current_user)):
    """Create a new milk collection record"""
    collection_dict = collection_data.dict()
    collection_dict["id"] = str(uuid.uuid4())
    collection_dict["timestamp"] = datetime.utcnow().isoformat()
    
    collection = await db_service.create_collection(collection_dict)
    if not collection:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create collection record"
        )
    
    return CollectionResponse(**collection)

@api_router.get("/collections", response_model=List[CollectionResponse])
async def get_collections(
    limit: int = 100, 
    offset: int = 0, 
    farmer_id: str = None,
    current_user = Depends(get_current_user)
):
    """Get milk collection records"""
    collections = await db_service.get_collections(limit=limit, offset=offset, farmer_id=farmer_id)
    return [CollectionResponse(**collection) for collection in collections]

# ===================
# COW MANAGEMENT ROUTES
# ===================

@api_router.post("/cows")
async def create_cow(cow_data: CowCreate, current_user = Depends(get_current_user)):
    """Create a new cow record"""
    cow_dict = cow_data.dict()
    cow_dict["id"] = str(uuid.uuid4())
    
    cow = await db_service.create_cow(cow_dict)
    if not cow:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create cow record"
        )
    
    return cow

@api_router.get("/cows")
async def get_cows(farmer_id: str = None, current_user = Depends(get_current_user)):
    """Get cows, optionally filtered by farmer"""
    cows = await db_service.get_cows(farmer_id=farmer_id)
    return cows

# ===================
# STAFF MANAGEMENT ROUTES
# ===================

@api_router.post("/staff")
async def create_staff(staff_data: StaffCreate, current_user = Depends(get_current_user)):
    """Create a new staff member"""
    staff_dict = staff_data.dict()
    staff_dict["id"] = str(uuid.uuid4())
    
    staff = await db_service.create_staff(staff_dict)
    if not staff:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create staff record"
        )
    
    return staff

@api_router.get("/staff")
async def get_staff(current_user = Depends(get_current_user)):
    """Get staff members"""
    staff = await db_service.get_staff()
    return staff

# ===================
# AI CHAT ROUTES
# ===================

@api_router.post("/chat", response_model=ChatResponse)
async def chat_with_ai(chat_request: ChatRequest, current_user = Depends(get_current_user)):
    """Chat with AI assistant"""
    messages = [
        {"role": "system", "content": "You are a helpful AI assistant for DairyChain Pro, a dairy farm management system. Provide helpful insights about dairy farming, milk collection, and farm management."},
        {"role": "user", "content": chat_request.message}
    ]
    
    if chat_request.context:
        messages.insert(1, {"role": "system", "content": f"Context: {chat_request.context}"})
    
    ai_response = await ai_service.chat_completion(messages)
    if not ai_response:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="AI service unavailable"
        )
    
    return ChatResponse(
        response=ai_response["content"],
        model=ai_response["model"],
        timestamp=ai_response["timestamp"],
        session_id=chat_request.session_id
    )

# ===================
# ANALYTICS ROUTES
# ===================

@api_router.get("/analytics/dashboard", response_model=DashboardStats)
async def get_dashboard_stats(current_user = Depends(get_current_user)):
    """Get dashboard analytics"""
    stats = await db_service.get_dashboard_stats()
    return DashboardStats(**stats)

# ===================
# FILE UPLOAD ROUTES
# ===================

@api_router.post("/upload/image")
async def upload_image(
    file: UploadFile = File(...),
    folder: str = Form("images"),
    current_user = Depends(get_current_user)
):
    """Upload an image file"""
    result = await file_service.upload_image(file, folder)
    return result

@api_router.post("/upload/document")
async def upload_document(
    file: UploadFile = File(...),
    folder: str = Form("documents"),
    current_user = Depends(get_current_user)
):
    """Upload a document file"""
    result = await file_service.upload_document(file, folder)
    return result

@api_router.post("/farmers/{farmer_id}/kyc-upload")
async def upload_farmer_kyc_document(
    farmer_id: str,
    file: UploadFile = File(...),
    doc_type: str = Form("gov_id"),  # gov_id, selfie, etc.
    current_user = Depends(get_current_user)
):
    """Upload KYC document for farmer"""
    # Validate farmer exists
    farmer = await db_service.get_farmer_by_id(farmer_id)
    if not farmer:
        raise HTTPException(status_code=404, detail="Farmer not found")
    
    # Upload document
    folder = f"kyc/{farmer_id}"
    if doc_type == "selfie":
        result = await file_service.upload_image(file, folder)
    else:
        result = await file_service.upload_document(file, folder)
    
    # Update farmer record with document URL
    if result and result.get("success"):
        update_data = {}
        if doc_type == "gov_id":
            update_data["gov_id_url"] = result["url"]
        elif doc_type == "selfie":
            update_data["selfie_url"] = result["url"]
        
        if update_data and db_service.use_production and db_service.supabase:
            db_service.supabase.table('farmers').update(update_data).eq('id', farmer_id).execute()
    
    return result

@api_router.post("/collections/{collection_id}/photo")
async def upload_collection_photo(
    collection_id: str,
    file: UploadFile = File(...),
    current_user = Depends(get_current_user)
):
    """Upload photo for milk collection"""
    # Upload photo
    folder = f"collections/{collection_id}"
    result = await file_service.upload_image(file, folder)
    
    # Update collection record with photo URL
    if result and result.get("success") and db_service.use_production and db_service.supabase:
        db_service.supabase.table('collections').update({
            "photo_url": result["url"]
        }).eq('id', collection_id).execute()
    
    return result

# ===================
# STATUS CHECK ROUTES (LEGACY SUPPORT)
# ===================

@api_router.post("/status", response_model=StatusCheckResponse)
async def create_status_check(
    input_data: StatusCheckCreate,
    current_user = Depends(get_current_user)
):
    status_check = await db_service.create_status_check(input_data.client_name)
    if not status_check:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create status check"
        )
    
    return StatusCheckResponse(
        id=status_check["id"],
        client_name=status_check["client_name"],
        timestamp=datetime.fromisoformat(status_check["timestamp"].replace('Z', '+00:00'))
    )

@api_router.get("/status", response_model=List[StatusCheckResponse])
async def get_status_checks(current_user = Depends(get_current_user)):
    status_checks = await db_service.get_status_checks()
    
    return [
        StatusCheckResponse(
            id=check["id"],
            client_name=check["client_name"],
            timestamp=datetime.fromisoformat(check["timestamp"].replace('Z', '+00:00'))
        )
        for check in status_checks
    ]

# Include the router in the main app
app.include_router(api_router)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    logger.info("DairyChain Pro Production API starting up...")
    
    # Check database health
    db_health = await db_service.health_check()
    logger.info(f"Database status: {db_health}")
    
    # Check AI service health
    ai_health = ai_service.get_health_status()
    logger.info(f"AI service status: {ai_health}")

@app.on_event("shutdown")
async def shutdown_event():
    logger.info("DairyChain Pro Production API shutting down...")