"""
File Upload Service for DairyChain Pro
Handles image and document uploads using Supabase Storage
"""

import os
import uuid
import logging
from datetime import datetime
from typing import Optional, Dict, Any
from pathlib import Path
from supabase import create_client, Client
from fastapi import UploadFile, HTTPException
import mimetypes

logger = logging.getLogger(__name__)

class FileService:
    """File upload service using Supabase Storage"""
    
    def __init__(self):
        self.supabase_url = os.environ.get("SUPABASE_URL")
        self.supabase_key = os.environ.get("SUPABASE_KEY")
        
        self.supabase: Optional[Client] = None
        self.bucket_name = "dairychain-files"  # Default bucket name
        
        if self.supabase_url and self.supabase_key:
            try:
                self.supabase = create_client(self.supabase_url, self.supabase_key)
                logger.info("File service initialized with Supabase Storage")
                # Create bucket if it doesn't exist
                self._ensure_bucket_exists()
            except Exception as e:
                logger.error(f"Failed to initialize file service: {e}")
                self.supabase = None
        else:
            logger.warning("Supabase credentials not found for file service")

    def _ensure_bucket_exists(self):
        """Ensure the storage bucket exists"""
        try:
            # Try to get bucket info
            bucket_info = self.supabase.storage.get_bucket(self.bucket_name)
            if bucket_info:
                logger.info(f"Bucket '{self.bucket_name}' exists")
        except Exception:
            try:
                # Create bucket if it doesn't exist
                self.supabase.storage.create_bucket(self.bucket_name, {"public": True})
                logger.info(f"Created bucket '{self.bucket_name}'")
            except Exception as e:
                logger.error(f"Failed to create bucket: {e}")

    def _generate_filename(self, original_filename: str, file_type: str = "document") -> str:
        """Generate unique filename with proper extension"""
        file_ext = Path(original_filename).suffix.lower()
        unique_id = str(uuid.uuid4())
        timestamp = int(datetime.utcnow().timestamp())
        
        return f"{file_type}/{timestamp}_{unique_id}{file_ext}"

    def _validate_file_type(self, file: UploadFile, allowed_types: list) -> bool:
        """Validate file type"""
        if not file.content_type:
            return False
        
        return any(file.content_type.startswith(allowed_type) for allowed_type in allowed_types)

    async def upload_image(self, file: UploadFile, folder: str = "images") -> Optional[Dict[str, Any]]:
        """Upload an image file"""
        if not self.supabase:
            raise HTTPException(status_code=503, detail="File upload service unavailable")
        
        # Validate file type
        allowed_image_types = ["image/jpeg", "image/png", "image/gif", "image/webp"]
        if not self._validate_file_type(file, allowed_image_types):
            raise HTTPException(status_code=400, detail="Invalid image file type")
        
        # Check file size (max 5MB for images)
        max_size = 5 * 1024 * 1024  # 5MB
        content = await file.read()
        if len(content) > max_size:
            raise HTTPException(status_code=400, detail="Image file too large (max 5MB)")
        
        try:
            # Generate unique filename
            filename = self._generate_filename(file.filename, folder)
            
            # Upload to Supabase Storage
            result = self.supabase.storage.from_(self.bucket_name).upload(
                file=content,
                path=filename,
                file_options={"content-type": file.content_type}
            )
            
            if result.status_code == 200:
                # Get public URL
                public_url = self.supabase.storage.from_(self.bucket_name).get_public_url(filename)
                
                return {
                    "success": True,
                    "filename": filename,
                    "url": public_url,
                    "size": len(content),
                    "content_type": file.content_type
                }
            else:
                logger.error(f"Upload failed: {result}")
                raise HTTPException(status_code=500, detail="Failed to upload image")
                
        except Exception as e:
            logger.error(f"Error uploading image: {e}")
            raise HTTPException(status_code=500, detail=f"Upload error: {str(e)}")

    async def upload_document(self, file: UploadFile, folder: str = "documents") -> Optional[Dict[str, Any]]:
        """Upload a document file"""
        if not self.supabase:
            raise HTTPException(status_code=503, detail="File upload service unavailable")
        
        # Validate file type
        allowed_doc_types = ["application/pdf", "image/jpeg", "image/png", "application/msword", 
                           "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]
        if not self._validate_file_type(file, allowed_doc_types):
            raise HTTPException(status_code=400, detail="Invalid document file type")
        
        # Check file size (max 10MB for documents)
        max_size = 10 * 1024 * 1024  # 10MB
        content = await file.read()
        if len(content) > max_size:
            raise HTTPException(status_code=400, detail="Document file too large (max 10MB)")
        
        try:
            # Generate unique filename
            filename = self._generate_filename(file.filename, folder)
            
            # Upload to Supabase Storage
            result = self.supabase.storage.from_(self.bucket_name).upload(
                file=content,
                path=filename,
                file_options={"content-type": file.content_type}
            )
            
            if result.status_code == 200:
                # Get public URL
                public_url = self.supabase.storage.from_(self.bucket_name).get_public_url(filename)
                
                return {
                    "success": True,
                    "filename": filename,
                    "url": public_url,
                    "size": len(content),
                    "content_type": file.content_type
                }
            else:
                logger.error(f"Upload failed: {result}")
                raise HTTPException(status_code=500, detail="Failed to upload document")
                
        except Exception as e:
            logger.error(f"Error uploading document: {e}")
            raise HTTPException(status_code=500, detail=f"Upload error: {str(e)}")

    async def delete_file(self, filename: str) -> bool:
        """Delete a file from storage"""
        if not self.supabase:
            return False
        
        try:
            result = self.supabase.storage.from_(self.bucket_name).remove([filename])
            return result.status_code == 200
        except Exception as e:
            logger.error(f"Error deleting file {filename}: {e}")
            return False

    def get_file_url(self, filename: str) -> Optional[str]:
        """Get public URL for a file"""
        if not self.supabase:
            return None
        
        try:
            return self.supabase.storage.from_(self.bucket_name).get_public_url(filename)
        except Exception as e:
            logger.error(f"Error getting file URL: {e}")
            return None

# Global file service instance
file_service = FileService()