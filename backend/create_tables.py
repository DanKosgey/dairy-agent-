#!/usr/bin/env python3

import requests
import json
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Supabase configuration  
SUPABASE_URL = "https://manrkcuhthlewyqcagas.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hbnJrY3VodGhsZXd5cWNhZ2FzIiwicm9sZUI6ImFub24iLCJpYXQiOjE3NTg2MTY2MDAsImV4cCI6MjA3NDE5MjYwMH0.z1VXHrhQlB3aU9ewOmSWpa3vjFIWcnPwhs7bzMwj5F8"

def create_tables():
    """Create essential tables using Supabase REST API"""
    
    headers = {
        'apikey': SUPABASE_KEY,
        'Authorization': f'Bearer {SUPABASE_KEY}',
        'Content-Type': 'application/json'
    }
    
    # Create status_checks table
    logger.info("Creating status_checks table...")
    
    # Let's try to create a simple record first to see what happens
    try:
        url = f"{SUPABASE_URL}/rest/v1/status_checks"
        data = {
            "client_name": "test_client"
        }
        
        response = requests.post(url, headers=headers, json=data)
        
        if response.status_code == 201:
            logger.info("✅ status_checks table exists and working!")
            return True
        elif "PGRST205" in response.text:
            logger.info("❌ Table doesn't exist, need to create it via SQL")
            return False
        else:
            logger.error(f"Unexpected response: {response.status_code} - {response.text}")
            return False
            
    except Exception as e:
        logger.error(f"Error testing table: {e}")
        return False

if __name__ == "__main__":
    create_tables()