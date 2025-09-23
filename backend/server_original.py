"""
DairyChain Pro Main Server
Routes traffic between production and legacy endpoints
"""

import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Check if we should use production server
USE_PRODUCTION = os.environ.get("USE_PRODUCTION_SERVER", "true").lower() == "true"

if USE_PRODUCTION:
    # Import and use production server
    from production_server import app
    print("🚀 DairyChain Pro Production Server Active")
else:
    # Import and use legacy server (for fallback)
    from server_original import app  
    print("⚠️  DairyChain Pro Legacy Server Active")

# Export the app for uvicorn
__all__ = ["app"]