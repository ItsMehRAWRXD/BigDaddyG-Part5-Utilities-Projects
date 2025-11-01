# Offer via API
@app.post("/generate-code")
async def generate_code(prompt: str):
    response = ollama.generate(model='codellama:34b', prompt=prompt)
    return {"code": response['response']}

# Charge: $0.10-0.50 per generation