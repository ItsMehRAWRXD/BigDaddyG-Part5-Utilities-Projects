# Minimal Configuration System for Agentic AI
class Config:
    def __init__(self):
        # Core toggles
        self.enabled = True
        self.auto_mode = False
        self.verbose = False
        
        # Feature toggles
        self.code_analysis = True
        self.file_operations = True
        self.security_scan = False
        
    def toggle(self, feature):
        """Toggle any boolean feature"""
        if hasattr(self, feature):
            setattr(self, feature, not getattr(self, feature))
            return f"{feature}: {getattr(self, feature)}"
        return f"Unknown feature: {feature}"
    
    def status(self):
        """Show current configuration"""
        return {k: v for k, v in self.__dict__.items() if isinstance(v, bool)}

# Global config instance
config = Config()