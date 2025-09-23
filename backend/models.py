from sqlalchemy import Column, String, Integer, Float, Boolean, DateTime, Text, ForeignKey, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID, ARRAY, JSON
from database import Base
from datetime import datetime
import uuid
import enum

class KYCStatus(enum.Enum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"

class TaskStatus(enum.Enum):
    PENDING = "pending"
    APPROVED = "approved"
    IN_PROGRESS = "in_progress"
    EVIDENCE_SUBMITTED = "evidence_submitted"
    COMPLETED = "completed"
    REJECTED = "rejected"

class QualityGrade(enum.Enum):
    A = "A"
    B = "B" 
    C = "C"

class PaymentStatus(enum.Enum):
    PENDING = "pending"
    PAID = "paid"
    FAILED = "failed"

class PaymentMethod(enum.Enum):
    MPESA = "mpesa"
    BANK = "bank"
    PAYSTACK = "paystack"

class StaffRole(enum.Enum):
    COLLECTOR = "collector"
    SUPERVISOR = "supervisor"
    ADMIN = "admin"

class LactationStage(enum.Enum):
    EARLY = "early"
    PEAK = "peak"
    MID = "mid"
    LATE = "late"
    DRY = "dry"

class User(Base):
    __tablename__ = "users"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    username = Column(String(50), unique=True, nullable=False)
    email = Column(String(255), unique=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255))
    is_active = Column(Boolean, default=True)
    is_admin = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Farmer(Base):
    __tablename__ = "farmers"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(255), nullable=False)
    phone = Column(String(20), unique=True, nullable=False)
    email = Column(String(255), unique=True)
    address = Column(Text)
    gps_latitude = Column(Float)
    gps_longitude = Column(Float)
    national_id = Column(String(50), unique=True, nullable=False)
    gov_id_url = Column(String(500))
    selfie_url = Column(String(500))
    qr_code = Column(String(100), unique=True)
    nfc_uid = Column(String(100), unique=True)
    kyc_status = Column(Enum(KYCStatus), default=KYCStatus.PENDING)
    registered_at = Column(DateTime, default=datetime.utcnow)
    approved_at = Column(DateTime)
    rejected_reason = Column(Text)
    card_issued = Column(Boolean, default=False)
    daily_validation_code = Column(String(10))
    
    # Relationships
    cows = relationship("Cow", back_populates="farmer")
    collections = relationship("Collection", back_populates="farmer")
    payments = relationship("Payment", back_populates="farmer")

class Cow(Base):
    __tablename__ = "cows"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    farmer_id = Column(UUID(as_uuid=True), ForeignKey("farmers.id"), nullable=False)
    breed = Column(String(100), nullable=False)
    birth_year = Column(Integer, nullable=False)
    is_pregnant = Column(Boolean, default=False)
    expected_calving_date = Column(DateTime)
    lactation_stage = Column(Enum(LactationStage), nullable=False)
    photos = Column(ARRAY(String))
    health_score = Column(Integer)
    last_yield = Column(Float)
    avg_yield_30_days = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    farmer = relationship("Farmer", back_populates="cows")

class Staff(Base):
    __tablename__ = "staff"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    name = Column(String(255), nullable=False)
    phone = Column(String(20), unique=True, nullable=False)
    email = Column(String(255), unique=True)
    role = Column(Enum(StaffRole), nullable=False)
    is_active = Column(Boolean, default=True)
    last_active_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user = relationship("User")
    collections = relationship("Collection", back_populates="staff")

class Collection(Base):
    __tablename__ = "collections"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    farmer_id = Column(UUID(as_uuid=True), ForeignKey("farmers.id"), nullable=False)
    staff_id = Column(UUID(as_uuid=True), ForeignKey("staff.id"), nullable=False)
    liters = Column(Float, nullable=False)
    gps_latitude = Column(Float, nullable=False)
    gps_longitude = Column(Float, nullable=False)
    photo_url = Column(String(500))
    timestamp = Column(DateTime, default=datetime.utcnow)
    tx_hash = Column(String(100))  # Blockchain transaction hash
    validation_code = Column(String(10), nullable=False)
    quality_grade = Column(Enum(QualityGrade), default=QualityGrade.A)
    temperature = Column(Float)
    fat_content = Column(Float)
    protein_content = Column(Float)
    
    # Relationships
    farmer = relationship("Farmer", back_populates="collections")
    staff = relationship("Staff", back_populates="collections")

class Payment(Base):
    __tablename__ = "payments"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    farmer_id = Column(UUID(as_uuid=True), ForeignKey("farmers.id"), nullable=False)
    period_month = Column(String(7), nullable=False)  # YYYY-MM format
    total_liters = Column(Float, nullable=False)
    rate_per_liter = Column(Float, nullable=False)
    total_amount = Column(Float, nullable=False)
    status = Column(Enum(PaymentStatus), default=PaymentStatus.PENDING)
    paid_at = Column(DateTime)
    tx_reference = Column(String(100), unique=True)
    payment_method = Column(Enum(PaymentMethod))
    phone_number = Column(String(20))
    account_number = Column(String(50))
    
    # Relationships
    farmer = relationship("Farmer", back_populates="payments")

class Task(Base):
    __tablename__ = "tasks"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    location = Column(String(255), nullable=False)
    budget = Column(Float, nullable=False)
    status = Column(Enum(TaskStatus), default=TaskStatus.PENDING)
    created_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    approved_by = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    evidence_urls = Column(ARRAY(String))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    priority = Column(String(20))
    category = Column(String(100))
    deadline = Column(DateTime)
    
    # Relationships
    creator = relationship("User", foreign_keys=[created_by])
    approver = relationship("User", foreign_keys=[approved_by])
    comments = relationship("TaskComment", back_populates="task")

class TaskComment(Base):
    __tablename__ = "task_comments"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    task_id = Column(UUID(as_uuid=True), ForeignKey("tasks.id"), nullable=False)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    content = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    task = relationship("Task", back_populates="comments")
    user = relationship("User")

class StatusCheck(Base):
    __tablename__ = "status_checks"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    client_name = Column(String(255), nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow)