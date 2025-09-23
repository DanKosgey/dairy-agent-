import os
from typing import Optional, Dict, Any, List
from emergentintegrations.llm.chat import LlmChat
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
            if self.emergent_key:
                # Create a default chat instance
                self.emergent_client = LlmChat(
                    api_key=self.emergent_key,
                    session_id="default",
                    system_message="You are a helpful AI assistant for DairyChain Pro dairy farm management system."
                )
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
        """Generate text using available AI service"""
        client_type, client = self._get_available_client()
        
        if not client:
            logger.error("No AI client available")
            return None

        try:
            if client_type == "emergent":
                # Use the emergent chat client
                from emergentintegrations.llm.chat import UserMessage
                user_msg = UserMessage(text=prompt)
                response = client.chat([user_msg])
                
                if response and hasattr(response, 'choices') and len(response.choices) > 0:
                    return response.choices[0].message.content
                else:
                    return str(response) if response else None
            
            elif client_type == "gemini":
                response = client.generate_content(prompt)
                return response.text
            
        except Exception as e:
            logger.error(f"Error generating text with {client_type}: {e}")
            # Try fallback if primary fails
            if client_type == "emergent" and self.gemini_client:
                try:
                    response = self.gemini_client.generate_content(prompt)
                    return response.text
                except Exception as e2:
                    logger.error(f"Fallback Gemini also failed: {e2}")
            return None

    async def chat_completion(self, messages: List[Dict[str, str]], model: str = "gemini-pro") -> Optional[Dict[str, Any]]:
        """Generate chat completion"""
        client_type, client = self._get_available_client()
        
        if not client:
            logger.error("No AI client available")
            return None

        try:
            if client_type == "emergent":
                from emergentintegrations.llm.chat import UserMessage
                
                # Convert messages to user message format (use last user message)
                user_content = ""
                for msg in messages:
                    if msg.get('role') == 'user':
                        user_content = msg.get('content', '')
                
                user_msg = UserMessage(text=user_content)
                response = client.chat([user_msg])
                
                if response and hasattr(response, 'choices') and len(response.choices) > 0:
                    content = response.choices[0].message.content
                else:
                    content = str(response) if response else "No response"
                
                return {
                    "content": content,
                    "role": "assistant",
                    "model": f"{model}_emergent",
                    "timestamp": datetime.utcnow()
                }
            
            elif client_type == "gemini":
                # Convert messages to single prompt for Gemini
                prompt = "\n".join([f"{msg['role']}: {msg['content']}" for msg in messages])
                response = client.generate_content(prompt)
                return {
                    "content": response.text,
                    "role": "assistant", 
                    "model": f"{model}_gemini",
                    "timestamp": datetime.utcnow()
                }
            
        except Exception as e:
            logger.error(f"Error in chat completion with {client_type}: {e}")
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
            "status": "healthy" if (self.emergent_client or self.gemini_client) else "unhealthy",
            "primary_service": "emergent" if self.use_emergent else "gemini",
            "emergent_available": bool(self.emergent_client),
            "gemini_available": bool(self.gemini_client),
            "emergent_key_configured": bool(self.emergent_key),
            "gemini_key_configured": bool(self.gemini_key)
        }

# Global AI service instance
ai_service = AIService()