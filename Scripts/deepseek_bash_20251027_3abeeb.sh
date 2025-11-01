# Install Ollama for easy LLM management
curl -fsSL https://ollama.ai/install.sh | sh

# Pull models (your 64GB RAM can handle these!)
ollama pull codellama:34b
ollama pull mistral:latest
ollama pull llama2:13b

# Run API server
ollama serve