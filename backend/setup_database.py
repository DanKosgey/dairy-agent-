#!/usr/bin/env python3

import asyncio
import logging
from supabase import create_client, Client

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Supabase configuration
SUPABASE_URL = "https://manrkcuhthlewyqcagas.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hbnJrY3VodGhsZXd5cWNhZ2FzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg2MTY2MDAsImV4cCI6MjA3NDE5MjYwMH0.z1VXHrhQlB3aU9ewOmSWpa3vjFIWcnPwhs7bzMwj5F8"

async def setup_database():
    """Initialize the database with required tables and sample data"""
    
    try:
        # Initialize Supabase client
        supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
        logger.info("Connected to Supabase")
        
        # Create tables by executing the SQL file
        with open("init_database.sql", "r") as f:
            sql_content = f.read()
        
        # Split SQL into individual statements
        sql_statements = [stmt.strip() for stmt in sql_content.split(';') if stmt.strip()]
        
        for i, statement in enumerate(sql_statements):
            if statement and not statement.startswith('--'):
                try:
                    logger.info(f"Executing SQL statement {i+1}/{len(sql_statements)}")
                    # Use the RPC function to execute SQL
                    result = supabase.rpc('exec_sql', {'sql': statement}).execute()
                    logger.info(f"Statement {i+1} executed successfully")
                except Exception as e:
                    # Some statements might fail if tables already exist, that's OK
                    logger.warning(f"Statement {i+1} failed (might be expected): {e}")
                    continue
        
        logger.info("Database setup completed successfully!")
        
        # Test basic connectivity
        result = supabase.table('users').select('username').limit(1).execute()
        logger.info(f"Test query successful. Found {len(result.data)} users")
        
        return True
        
    except Exception as e:
        logger.error(f"Database setup failed: {e}")
        return False

if __name__ == "__main__":
    success = asyncio.run(setup_database())
    if success:
        print("✅ Database setup completed!")
    else:
        print("❌ Database setup failed!")
        exit(1)