-- DairyChain Pro Database Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Status checks table (for health monitoring)
CREATE TABLE IF NOT EXISTS status_checks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    client_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Farmers table
CREATE TABLE IF NOT EXISTS farmers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE,
    address TEXT,
    gps_latitude DECIMAL(10,8),
    gps_longitude DECIMAL(11,8),
    national_id VARCHAR(50) UNIQUE NOT NULL,
    gov_id_url VARCHAR(500),
    selfie_url VARCHAR(500),
    qr_code VARCHAR(100) UNIQUE,
    nfc_uid VARCHAR(100) UNIQUE,
    kyc_status VARCHAR(20) DEFAULT 'pending' CHECK (kyc_status IN ('pending', 'approved', 'rejected')),
    registered_at TIMESTAMPTZ DEFAULT NOW(),
    approved_at TIMESTAMPTZ,
    rejected_reason TEXT,
    card_issued BOOLEAN DEFAULT FALSE,
    daily_validation_code VARCHAR(10)
);

-- Cows table
CREATE TABLE IF NOT EXISTS cows (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id UUID REFERENCES farmers(id) ON DELETE CASCADE,
    breed VARCHAR(100) NOT NULL,
    birth_year INTEGER NOT NULL,
    is_pregnant BOOLEAN DEFAULT FALSE,
    expected_calving_date TIMESTAMPTZ,
    lactation_stage VARCHAR(20) NOT NULL CHECK (lactation_stage IN ('early', 'peak', 'mid', 'late', 'dry')),
    photos TEXT[],
    health_score INTEGER,
    last_yield DECIMAL(10,2),
    avg_yield_30_days DECIMAL(10,2),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Staff table
CREATE TABLE IF NOT EXISTS staff (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE,
    role VARCHAR(20) NOT NULL CHECK (role IN ('collector', 'supervisor', 'admin')),
    is_active BOOLEAN DEFAULT TRUE,
    last_active_at TIMESTAMPTZ DEFAULT NOW()
);

-- Collections table (milk collection records)
CREATE TABLE IF NOT EXISTS collections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id UUID REFERENCES farmers(id) ON DELETE CASCADE,
    staff_id UUID REFERENCES staff(id) ON DELETE CASCADE,
    liters DECIMAL(10,2) NOT NULL,
    gps_latitude DECIMAL(10,8) NOT NULL,
    gps_longitude DECIMAL(11,8) NOT NULL,
    photo_url VARCHAR(500),
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    tx_hash VARCHAR(100),
    validation_code VARCHAR(10) NOT NULL,
    quality_grade VARCHAR(1) DEFAULT 'A' CHECK (quality_grade IN ('A', 'B', 'C')),
    temperature DECIMAL(5,2),
    fat_content DECIMAL(5,2),
    protein_content DECIMAL(5,2)
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id UUID REFERENCES farmers(id) ON DELETE CASCADE,
    period_month VARCHAR(7) NOT NULL,
    total_liters DECIMAL(10,2) NOT NULL,
    rate_per_liter DECIMAL(10,2) NOT NULL,
    total_amount DECIMAL(12,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed')),
    paid_at TIMESTAMPTZ,
    tx_reference VARCHAR(100) UNIQUE,
    payment_method VARCHAR(20) CHECK (payment_method IN ('mpesa', 'bank', 'paystack')),
    phone_number VARCHAR(20),
    account_number VARCHAR(50)
);

-- Tasks table
CREATE TABLE IF NOT EXISTS tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(255) NOT NULL,
    budget DECIMAL(12,2) NOT NULL,
    status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'in_progress', 'evidence_submitted', 'completed', 'rejected')),
    created_by UUID REFERENCES users(id) ON DELETE CASCADE,
    approved_by UUID REFERENCES users(id),
    evidence_urls TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    priority VARCHAR(20),
    category VARCHAR(100),
    deadline TIMESTAMPTZ
);

-- Task comments table
CREATE TABLE IF NOT EXISTS task_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_farmers_phone ON farmers(phone);
CREATE INDEX IF NOT EXISTS idx_farmers_email ON farmers(email);
CREATE INDEX IF NOT EXISTS idx_farmers_kyc_status ON farmers(kyc_status);
CREATE INDEX IF NOT EXISTS idx_collections_farmer_id ON collections(farmer_id);
CREATE INDEX IF NOT EXISTS idx_collections_staff_id ON collections(staff_id);
CREATE INDEX IF NOT EXISTS idx_collections_timestamp ON collections(timestamp);
CREATE INDEX IF NOT EXISTS idx_payments_farmer_id ON payments(farmer_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_tasks_created_by ON tasks(created_by);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);

-- Insert sample admin user
INSERT INTO users (username, email, hashed_password, full_name, is_admin)
VALUES (
    'admin',
    'admin@dairychain.pro',
    '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', -- password: admin123
    'Admin User',
    TRUE
) ON CONFLICT (username) DO NOTHING;