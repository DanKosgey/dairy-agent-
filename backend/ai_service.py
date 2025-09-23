import os
from typing import Optional, Dict, Any
from emergentintegrations import EmergentIntegrations
import logging

logger = logging.getLogger(__name__)

class AIService:
    def __init__(self):
        self.emergent_key = os.environ.get("EMERGENT_LLM_KEY", "sk-emergent-31a3e6cE6Dc7eEe1c1")
        try:
            self.client = EmergentIntegrations(api_key=self.emergent_key)
            logger.info("AI Service initialized with Emergent LLM key")
        except Exception as e:
            logger.error(f"Failed to initialize AI Service: {e}")
            self.client = None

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