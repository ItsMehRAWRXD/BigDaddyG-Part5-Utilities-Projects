#!/bin/bash
# ai-services-setup.sh

echo "🚀 Setting up AI Money-Making Suite..."

# Install dependencies
sudo apt update && sudo apt install python3 python3-pip git -y

# Stable Diffusion
git clone https://github.com/AUTOMATIC1111/stable-diffusion-webui
cd stable-diffusion-webui && pip install -r requirements.txt

# Local LLMs
curl -fsSL https://ollama.ai/install.sh | sh

# Blender for rendering
sudo snap install blender --classic

echo "✅ AI services ready! Start earning!"