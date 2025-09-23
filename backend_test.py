#!/usr/bin/env python3
"""
Comprehensive Backend Testing for DairyChain Pro Production Server
Tests all critical production features including database, authentication, APIs, AI, and file uploads
"""

import asyncio
import requests
import json
import os
import sys
from datetime import datetime
from pathlib import Path
import tempfile
from io import BytesIO

# Add backend to path for imports
sys.path.append('/app/backend')

# Test configuration
BACKEND_URL = "https://farm-to-prod.preview.emergentagent.com/api"
TEST_TIMEOUT = 30

class DairyChainTester:
    def __init__(self):
        self.base_url = BACKEND_URL
        self.auth_token = None
        self.test_results = []
        self.session = requests.Session()
        self.session.timeout = TEST_TIMEOUT
        
    def log_test(self, test_name: str, success: bool, message: str = "", details: dict = None):
        """Log test result"""
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "timestamp": datetime.now().isoformat(),
            "details": details or {}
        }
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {message}")
        if details and not success:
            print(f"   Details: {details}")
    
    def test_health_check(self):
        """Test health check endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/health")
            
            if response.status_code == 200:
                data = response.json()
                self.log_test(
                    "Health Check Endpoint",
                    True,
                    f"API healthy, DB: {data.get('database', {}).get('status', 'unknown')}, AI: {data.get('ai_service', {}).get('status', 'unknown')}",
                    data
                )
                return True
            else:
                self.log_test(
                    "Health Check Endpoint",
                    False,
                    f"HTTP {response.status_code}: {response.text}",
                    {"status_code": response.status_code, "response": response.text}
                )
                return False
                
        except Exception as e:
            self.log_test("Health Check Endpoint", False, f"Connection error: {str(e)}")
            return False
    
    def test_root_endpoint(self):
        """Test root API endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/")
            
            if response.status_code == 200:
                data = response.json()
                expected_features = ["supabase_db", "ai_integration", "file_upload", "real_time_tracking"]
                has_features = all(feature in data.get("features", []) for feature in expected_features)
                
                self.log_test(
                    "Root API Endpoint",
                    has_features and data.get("status") == "production",
                    f"Version: {data.get('version')}, Status: {data.get('status')}, Features: {len(data.get('features', []))}/4",
                    data
                )
                return True
            else:
                self.log_test("Root API Endpoint", False, f"HTTP {response.status_code}")
                return False
                
        except Exception as e:
            self.log_test("Root API Endpoint", False, f"Error: {str(e)}")
            return False
    
    def test_authentication_system(self):
        """Test complete authentication flow"""
        # Test login with default admin user
        try:
            login_data = {
                "username": "admin",
                "password": "admin123"
            }
            
            response = self.session.post(f"{self.base_url}/auth/login", json=login_data)
            
            if response.status_code == 200:
                data = response.json()
                self.auth_token = data.get("access_token")
                user_info = data.get("user", {})
                
                self.log_test(
                    "Authentication Login",
                    bool(self.auth_token and user_info.get("username") == "admin"),
                    f"Admin login successful, token received, user: {user_info.get('username')}",
                    {"user_id": user_info.get("id"), "is_admin": user_info.get("is_admin")}
                )
                
                # Test protected endpoint with token
                if self.auth_token:
                    headers = {"Authorization": f"Bearer {self.auth_token}"}
                    me_response = self.session.get(f"{self.base_url}/auth/me", headers=headers)
                    
                    if me_response.status_code == 200:
                        me_data = me_response.json()
                        self.log_test(
                            "Authentication Token Validation",
                            me_data.get("username") == "admin",
                            f"Token validation successful for user: {me_data.get('username')}",
                            me_data
                        )
                        return True
                    else:
                        self.log_test("Authentication Token Validation", False, f"Token validation failed: HTTP {me_response.status_code}")
                        return False
                        
            else:
                self.log_test("Authentication Login", False, f"Login failed: HTTP {response.status_code} - {response.text}")
                return False
                
        except Exception as e:
            self.log_test("Authentication System", False, f"Error: {str(e)}")
            return False
    
    def test_farmers_api(self):
        """Test farmers CRUD operations"""
        if not self.auth_token:
            self.log_test("Farmers API", False, "No auth token available")
            return False
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        
        try:
            # Test creating a farmer
            farmer_data = {
                "name": "John Doe Farmer",
                "phone": "+254712345678",
                "email": "john.farmer@example.com",
                "address": "Nakuru County, Kenya",
                "gps_latitude": -0.3031,
                "gps_longitude": 36.0800,
                "national_id": "12345678"
            }
            
            create_response = self.session.post(f"{self.base_url}/farmers", json=farmer_data, headers=headers)
            
            if create_response.status_code == 200:
                created_farmer = create_response.json()
                farmer_id = created_farmer.get("id")
                
                self.log_test(
                    "Farmers API - Create",
                    bool(farmer_id and created_farmer.get("name") == farmer_data["name"]),
                    f"Farmer created successfully: {created_farmer.get('name')} (ID: {farmer_id})",
                    {"farmer_id": farmer_id, "kyc_status": created_farmer.get("kyc_status")}
                )
                
                # Test retrieving the farmer
                get_response = self.session.get(f"{self.base_url}/farmers/{farmer_id}", headers=headers)
                
                if get_response.status_code == 200:
                    retrieved_farmer = get_response.json()
                    self.log_test(
                        "Farmers API - Retrieve",
                        retrieved_farmer.get("id") == farmer_id,
                        f"Farmer retrieved successfully: {retrieved_farmer.get('name')}",
                        {"farmer_id": farmer_id}
                    )
                else:
                    self.log_test("Farmers API - Retrieve", False, f"Failed to retrieve farmer: HTTP {get_response.status_code}")
                
                # Test listing farmers
                list_response = self.session.get(f"{self.base_url}/farmers", headers=headers)
                
                if list_response.status_code == 200:
                    farmers_list = list_response.json()
                    self.log_test(
                        "Farmers API - List",
                        isinstance(farmers_list, list) and len(farmers_list) > 0,
                        f"Farmers list retrieved: {len(farmers_list)} farmers found",
                        {"count": len(farmers_list)}
                    )
                else:
                    self.log_test("Farmers API - List", False, f"Failed to list farmers: HTTP {list_response.status_code}")
                
                # Test KYC update
                kyc_response = self.session.patch(
                    f"{self.base_url}/farmers/{farmer_id}/kyc",
                    params={"status": "approved", "reason": "Test approval"},
                    headers=headers
                )
                
                if kyc_response.status_code == 200:
                    self.log_test(
                        "Farmers API - KYC Update",
                        True,
                        "KYC status updated successfully",
                        {"farmer_id": farmer_id, "new_status": "approved"}
                    )
                else:
                    self.log_test("Farmers API - KYC Update", False, f"KYC update failed: HTTP {kyc_response.status_code}")
                
                return True
                
            else:
                self.log_test("Farmers API - Create", False, f"Failed to create farmer: HTTP {create_response.status_code} - {create_response.text}")
                return False
                
        except Exception as e:
            self.log_test("Farmers API", False, f"Error: {str(e)}")
            return False
    
    def test_collections_api(self):
        """Test milk collections API"""
        if not self.auth_token:
            self.log_test("Collections API", False, "No auth token available")
            return False
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        
        try:
            # First create a farmer and staff member for the collection
            farmer_data = {
                "name": "Test Farmer for Collection",
                "phone": "+254712345679",
                "email": "test.collection@example.com",
                "national_id": "87654321"
            }
            
            farmer_response = self.session.post(f"{self.base_url}/farmers", json=farmer_data, headers=headers)
            
            if farmer_response.status_code != 200:
                self.log_test("Collections API", False, "Failed to create test farmer for collection")
                return False
            
            farmer_id = farmer_response.json().get("id")
            
            # Create staff member
            staff_data = {
                "user_id": "test-user-id",
                "name": "Test Staff Member",
                "phone": "+254712345680",
                "email": "staff@example.com",
                "role": "collector"
            }
            
            staff_response = self.session.post(f"{self.base_url}/staff", json=staff_data, headers=headers)
            
            if staff_response.status_code != 200:
                self.log_test("Collections API", False, "Failed to create test staff for collection")
                return False
            
            staff_id = staff_response.json().get("id")
            
            # Now test collection creation
            collection_data = {
                "farmer_id": farmer_id,
                "staff_id": staff_id,
                "liters": 25.5,
                "gps_latitude": -0.3031,
                "gps_longitude": 36.0800,
                "validation_code": "VAL123456",
                "quality_grade": "A",
                "temperature": 4.2,
                "fat_content": 3.8,
                "protein_content": 3.2
            }
            
            create_response = self.session.post(f"{self.base_url}/collections", json=collection_data, headers=headers)
            
            if create_response.status_code == 200:
                created_collection = create_response.json()
                collection_id = created_collection.get("id")
                
                self.log_test(
                    "Collections API - Create",
                    bool(collection_id and created_collection.get("liters") == collection_data["liters"]),
                    f"Collection created: {created_collection.get('liters')} liters (ID: {collection_id})",
                    {"collection_id": collection_id, "tx_hash": created_collection.get("tx_hash")}
                )
                
                # Test retrieving collections
                list_response = self.session.get(f"{self.base_url}/collections", headers=headers)
                
                if list_response.status_code == 200:
                    collections_list = list_response.json()
                    self.log_test(
                        "Collections API - List",
                        isinstance(collections_list, list) and len(collections_list) > 0,
                        f"Collections retrieved: {len(collections_list)} records found",
                        {"count": len(collections_list)}
                    )
                else:
                    self.log_test("Collections API - List", False, f"Failed to list collections: HTTP {list_response.status_code}")
                
                return True
                
            else:
                self.log_test("Collections API - Create", False, f"Failed to create collection: HTTP {create_response.status_code} - {create_response.text}")
                return False
                
        except Exception as e:
            self.log_test("Collections API", False, f"Error: {str(e)}")
            return False
    
    def test_ai_chat_service(self):
        """Test AI chat integration"""
        if not self.auth_token:
            self.log_test("AI Chat Service", False, "No auth token available")
            return False
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        
        try:
            chat_data = {
                "message": "What are the best practices for milk quality testing?",
                "context": "dairy farm management",
                "session_id": "test-session-123"
            }
            
            response = self.session.post(f"{self.base_url}/chat", json=chat_data, headers=headers)
            
            if response.status_code == 200:
                chat_response = response.json()
                ai_response = chat_response.get("response", "")
                model_used = chat_response.get("model", "")
                
                self.log_test(
                    "AI Chat Service",
                    bool(ai_response and len(ai_response) > 10),
                    f"AI response received ({len(ai_response)} chars) using model: {model_used}",
                    {"model": model_used, "response_length": len(ai_response)}
                )
                return True
            else:
                self.log_test("AI Chat Service", False, f"AI chat failed: HTTP {response.status_code} - {response.text}")
                return False
                
        except Exception as e:
            self.log_test("AI Chat Service", False, f"Error: {str(e)}")
            return False
    
    def test_file_upload_service(self):
        """Test file upload functionality"""
        if not self.auth_token:
            self.log_test("File Upload Service", False, "No auth token available")
            return False
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        
        try:
            # Create a test image file
            test_image_content = b'\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01\x08\x02\x00\x00\x00\x90wS\xde\x00\x00\x00\tpHYs\x00\x00\x0b\x13\x00\x00\x0b\x13\x01\x00\x9a\x9c\x18\x00\x00\x00\nIDATx\x9cc\xf8\x00\x00\x00\x01\x00\x01\x00\x00\x00\x00IEND\xaeB`\x82'
            
            files = {
                'file': ('test_image.png', BytesIO(test_image_content), 'image/png')
            }
            data = {'folder': 'test_images'}
            
            response = self.session.post(f"{self.base_url}/upload/image", files=files, data=data, headers=headers)
            
            if response.status_code == 200:
                upload_result = response.json()
                success = upload_result.get("success", False)
                file_url = upload_result.get("url", "")
                
                self.log_test(
                    "File Upload Service - Image",
                    success and bool(file_url),
                    f"Image uploaded successfully: {upload_result.get('filename', 'unknown')}",
                    {"url": file_url, "size": upload_result.get("size", 0)}
                )
                
                # Test document upload
                test_doc_content = b'%PDF-1.4\n1 0 obj\n<<\n/Type /Catalog\n/Pages 2 0 R\n>>\nendobj\n2 0 obj\n<<\n/Type /Pages\n/Kids [3 0 R]\n/Count 1\n>>\nendobj\n3 0 obj\n<<\n/Type /Page\n/Parent 2 0 R\n/MediaBox [0 0 612 792]\n>>\nendobj\nxref\n0 4\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \ntrailer\n<<\n/Size 4\n/Root 1 0 R\n>>\nstartxref\n174\n%%EOF'
                
                doc_files = {
                    'file': ('test_document.pdf', BytesIO(test_doc_content), 'application/pdf')
                }
                doc_data = {'folder': 'test_documents'}
                
                doc_response = self.session.post(f"{self.base_url}/upload/document", files=doc_files, data=doc_data, headers=headers)
                
                if doc_response.status_code == 200:
                    doc_result = doc_response.json()
                    doc_success = doc_result.get("success", False)
                    
                    self.log_test(
                        "File Upload Service - Document",
                        doc_success,
                        f"Document uploaded successfully: {doc_result.get('filename', 'unknown')}",
                        {"url": doc_result.get("url", ""), "size": doc_result.get("size", 0)}
                    )
                    return True
                else:
                    self.log_test("File Upload Service - Document", False, f"Document upload failed: HTTP {doc_response.status_code}")
                    return False
                    
            else:
                self.log_test("File Upload Service - Image", False, f"Image upload failed: HTTP {response.status_code} - {response.text}")
                return False
                
        except Exception as e:
            self.log_test("File Upload Service", False, f"Error: {str(e)}")
            return False
    
    def test_dashboard_analytics(self):
        """Test dashboard analytics endpoint"""
        if not self.auth_token:
            self.log_test("Dashboard Analytics", False, "No auth token available")
            return False
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        
        try:
            response = self.session.get(f"{self.base_url}/analytics/dashboard", headers=headers)
            
            if response.status_code == 200:
                stats = response.json()
                required_fields = ["total_farmers", "active_farmers", "pending_kyc", "today_collections", "today_liters"]
                has_required_fields = all(field in stats for field in required_fields)
                
                self.log_test(
                    "Dashboard Analytics",
                    has_required_fields and stats.get("production") == True,
                    f"Analytics retrieved: {stats.get('total_farmers', 0)} farmers, {stats.get('today_collections', 0)} collections today",
                    stats
                )
                return True
            else:
                self.log_test("Dashboard Analytics", False, f"Analytics failed: HTTP {response.status_code}")
                return False
                
        except Exception as e:
            self.log_test("Dashboard Analytics", False, f"Error: {str(e)}")
            return False
    
    def test_staff_management(self):
        """Test staff management API"""
        if not self.auth_token:
            self.log_test("Staff Management", False, "No auth token available")
            return False
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        
        try:
            # Create staff member
            staff_data = {
                "user_id": "test-staff-user-id",
                "name": "Test Staff Member",
                "phone": "+254712345681",
                "email": "teststaff@example.com",
                "role": "supervisor"
            }
            
            create_response = self.session.post(f"{self.base_url}/staff", json=staff_data, headers=headers)
            
            if create_response.status_code == 200:
                created_staff = create_response.json()
                staff_id = created_staff.get("id")
                
                self.log_test(
                    "Staff Management - Create",
                    bool(staff_id and created_staff.get("name") == staff_data["name"]),
                    f"Staff created: {created_staff.get('name')} (Role: {created_staff.get('role')})",
                    {"staff_id": staff_id}
                )
                
                # Test listing staff
                list_response = self.session.get(f"{self.base_url}/staff", headers=headers)
                
                if list_response.status_code == 200:
                    staff_list = list_response.json()
                    self.log_test(
                        "Staff Management - List",
                        isinstance(staff_list, list) and len(staff_list) > 0,
                        f"Staff list retrieved: {len(staff_list)} members found",
                        {"count": len(staff_list)}
                    )
                else:
                    self.log_test("Staff Management - List", False, f"Failed to list staff: HTTP {list_response.status_code}")
                
                return True
                
            else:
                self.log_test("Staff Management - Create", False, f"Failed to create staff: HTTP {create_response.status_code} - {create_response.text}")
                return False
                
        except Exception as e:
            self.log_test("Staff Management", False, f"Error: {str(e)}")
            return False
    
    def test_cows_management(self):
        """Test cows management API"""
        if not self.auth_token:
            self.log_test("Cows Management", False, "No auth token available")
            return False
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        
        try:
            # First create a farmer for the cow
            farmer_data = {
                "name": "Cow Owner Farmer",
                "phone": "+254712345682",
                "email": "cowowner@example.com",
                "national_id": "11223344"
            }
            
            farmer_response = self.session.post(f"{self.base_url}/farmers", json=farmer_data, headers=headers)
            
            if farmer_response.status_code != 200:
                self.log_test("Cows Management", False, "Failed to create test farmer for cow")
                return False
            
            farmer_id = farmer_response.json().get("id")
            
            # Create cow
            cow_data = {
                "farmer_id": farmer_id,
                "breed": "Holstein Friesian",
                "birth_year": 2020,
                "is_pregnant": False,
                "lactation_stage": "mid"
            }
            
            create_response = self.session.post(f"{self.base_url}/cows", json=cow_data, headers=headers)
            
            if create_response.status_code == 200:
                created_cow = create_response.json()
                cow_id = created_cow.get("id")
                
                self.log_test(
                    "Cows Management - Create",
                    bool(cow_id and created_cow.get("breed") == cow_data["breed"]),
                    f"Cow created: {created_cow.get('breed')} (ID: {cow_id})",
                    {"cow_id": cow_id, "farmer_id": farmer_id}
                )
                
                # Test listing cows
                list_response = self.session.get(f"{self.base_url}/cows", headers=headers)
                
                if list_response.status_code == 200:
                    cows_list = list_response.json()
                    self.log_test(
                        "Cows Management - List",
                        isinstance(cows_list, list) and len(cows_list) > 0,
                        f"Cows list retrieved: {len(cows_list)} cows found",
                        {"count": len(cows_list)}
                    )
                else:
                    self.log_test("Cows Management - List", False, f"Failed to list cows: HTTP {list_response.status_code}")
                
                return True
                
            else:
                self.log_test("Cows Management - Create", False, f"Failed to create cow: HTTP {create_response.status_code} - {create_response.text}")
                return False
                
        except Exception as e:
            self.log_test("Cows Management", False, f"Error: {str(e)}")
            return False
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("🧪 Starting DairyChain Pro Backend Production Testing")
        print(f"🎯 Target URL: {self.base_url}")
        print("=" * 80)
        
        # Priority 1 - Critical Systems
        print("\n📋 PRIORITY 1 - CRITICAL SYSTEMS")
        print("-" * 40)
        
        health_ok = self.test_health_check()
        root_ok = self.test_root_endpoint()
        auth_ok = self.test_authentication_system()
        
        # Priority 2 - Core Features (only if auth works)
        print("\n📋 PRIORITY 2 - CORE FEATURES")
        print("-" * 40)
        
        if auth_ok:
            farmers_ok = self.test_farmers_api()
            collections_ok = self.test_collections_api()
            ai_ok = self.test_ai_chat_service()
            files_ok = self.test_file_upload_service()
            dashboard_ok = self.test_dashboard_analytics()
            staff_ok = self.test_staff_management()
            cows_ok = self.test_cows_management()
        else:
            print("⚠️  Skipping core features tests due to authentication failure")
            farmers_ok = collections_ok = ai_ok = files_ok = dashboard_ok = staff_ok = cows_ok = False
        
        # Summary
        print("\n" + "=" * 80)
        print("📊 TEST SUMMARY")
        print("=" * 80)
        
        passed_tests = sum(1 for result in self.test_results if result["success"])
        total_tests = len(self.test_results)
        
        print(f"✅ Passed: {passed_tests}/{total_tests} tests")
        print(f"❌ Failed: {total_tests - passed_tests}/{total_tests} tests")
        
        # Critical issues
        critical_failures = []
        for result in self.test_results:
            if not result["success"] and any(critical in result["test"] for critical in ["Health Check", "Authentication", "Database"]):
                critical_failures.append(result["test"])
        
        if critical_failures:
            print(f"\n🚨 CRITICAL FAILURES: {', '.join(critical_failures)}")
        
        # Detailed results
        print("\n📋 DETAILED RESULTS:")
        for result in self.test_results:
            status = "✅" if result["success"] else "❌"
            print(f"{status} {result['test']}: {result['message']}")
        
        return passed_tests, total_tests, critical_failures

def main():
    """Main test execution"""
    tester = DairyChainTester()
    passed, total, critical_failures = tester.run_all_tests()
    
    # Exit with appropriate code
    if critical_failures:
        print(f"\n💥 CRITICAL SYSTEM FAILURES DETECTED!")
        sys.exit(2)  # Critical failure
    elif passed < total:
        print(f"\n⚠️  Some tests failed but system is functional")
        sys.exit(1)  # Some failures
    else:
        print(f"\n🎉 ALL TESTS PASSED! Production system is ready.")
        sys.exit(0)  # All good

if __name__ == "__main__":
    main()