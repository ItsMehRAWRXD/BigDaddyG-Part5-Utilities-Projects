"""Configuration toggles for the agentic AI system"""

class Config:
    # Model settings
    MODEL_ENDPOINT = "http://localhost:11434/api/generate"
    MODEL_NAME = "codellama:13b"
    
    # Feature toggles
    ENABLE_TOOL_CALLING = True
    ENABLE_MEMORY = True
    ENABLE_LOGGING = True
    ENABLE_WEB_SEARCH = False
    ENABLE_CODE_EXECUTION = True
    
    # Safety settings
    MAX_TOOL_CALLS = 5
    TIMEOUT_SECONDS = 30
    SAFE_MODE = True
    
    # Paths
    TOOLS_DIR = "d:/agentic_ai/tools"
    LOGS_DIR = "d:/agentic_ai/logs"
    
    @classmethod
    def toggle(cls, feature: str, value: bool = None):
        """Toggle a feature on/off"""
        if hasattr(cls, feature):
            if value is None:
                setattr(cls, feature, not getattr(cls, feature))
            else:
                setattr(cls, feature, value)
            return getattr(cls, feature)
        return False