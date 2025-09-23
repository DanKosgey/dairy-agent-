import os
from typing import Optional, Dict, Any, List
from emergentintegrations import EmergentIntegrations
import google.generativeai as genai
import logging
from datetime import datetime

logger = logging.getLogger(__name__)

class AIService:
    def __init__(self):
        # Initialize Emergent LLM (primary)
        self.emergent_key = os.environ.get("EMERGENT_LLM_KEY", "sk-emergent-31a3e6cE6Dc7eEe1c1")
        self.emergent_client = None
        try:
            self.emergent_client = EmergentIntegrations(api_key=self.emergent_key)
            logger.info("AI Service initialized with Emergent LLM key")
        except Exception as e:
            logger.error(f"Failed to initialize Emergent AI Service: {e}")
        
        # Initialize Google Gemini (backup)
        self.gemini_key = os.environ.get("GEMINI_API_KEY", "")
        self.gemini_client = None
        if self.gemini_key:
            try:
                genai.configure(api_key=self.gemini_key)
                self.gemini_client = genai.GenerativeModel('gemini-pro')
                logger.info("Gemini AI Service initialized as backup")
            except Exception as e:
                logger.error(f"Failed to initialize Gemini AI Service: {e}")
        
        # Determine which service to use
        self.use_emergent = bool(self.emergent_client)
        logger.info(f"AI Service ready - Primary: {'Emergent' if self.use_emergent else 'Gemini'}")

    def _get_available_client(self):
        """Get available AI client with fallback"""
        if self.use_emergent and self.emergent_client:
            return "emergent", self.emergent_client
        elif self.gemini_client:
            return "gemini", self.gemini_client
        else:
            return None, None

    async def generate_text(self, prompt: str, model: str = "gemini-pro") -> Optional[str]:
        """Generate text using the specified model"""
        if not self.client:
            logger.error("AI client not initialized")
            return None

        try:
            response = await self.client.completions.create(
                model=model,
                messages=[
                    {
                        "role": "user", 
                        "content": prompt
                    }
                ],
                max_tokens=1000,
                temperature=0.7
            )
            
            return response.choices[0].message.content
        except Exception as e:
            logger.error(f"Error generating text: {e}")
            return None

    async def chat_completion(self, messages: list, model: str = "gemini-pro") -> Optional[Dict[str, Any]]:
        """Generate chat completion"""
        if not self.client:
            logger.error("AI client not initialized")
            return None

        try:
            response = await self.client.completions.create(
                model=model,
                messages=messages,
                max_tokens=1000,
                temperature=0.7
            )
            
            return {
                "content": response.choices[0].message.content,
                "role": "assistant",
                "model": model
            }
        except Exception as e:
            logger.error(f"Error in chat completion: {e}")
            return None

    async def analyze_farm_data(self, data: Dict[str, Any]) -> Optional[str]:
        """Analyze farm data and provide insights"""
        prompt = f"""
        You are an AI assistant for DairyChain Pro, a comprehensive dairy farm management platform.
        
        Analyze the following farm data and provide actionable insights:
        {data}
        
        Please provide:
        1. Key observations about the farm's performance
        2. Specific recommendations for improvement
        3. Any potential issues or concerns
        4. Optimization suggestions
        
        Keep the response concise but informative (2-3 paragraphs max).
        """
        
        return await self.generate_text(prompt)

    def get_health_status(self) -> Dict[str, Any]:
        """Get AI service health status"""
        return {
            "status": "healthy" if self.client else "unhealthy",
            "service": "EmergentIntegrations",
            "key_configured": bool(self.emergent_key)
        }

# Global AI service instance
ai_service = AIService()