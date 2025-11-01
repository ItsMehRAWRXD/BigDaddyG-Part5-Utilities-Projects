from fastapi import FastAPI, UploadFile
from fastapi.responses import HTMLResponse
import pandas as pd
import io

app = FastAPI()

@app.get("/", response_class=HTMLResponse)
async def home():
    return """
    <h1>AWS Cost Analyzer</h1>
    <form action="/analyze" enctype="multipart/form-data" method="post">
        <input type="file" name="file" required>
        <button type="submit">Analyze</button>
    </form>
    """

@app.post("/analyze")
async def analyze(file: UploadFile):
    content = await file.read()
    df = pd.read_csv(io.BytesIO(content))
    
    # Flexible column matching
    cost_col = None
    service_col = None
    
    for col in df.columns:
        if 'cost' in col.lower() or 'amount' in col.lower():
            cost_col = col
        if 'service' in col.lower() or 'product' in col.lower():
            service_col = col
    
    if not cost_col:
        return {"error": "No cost column found. Need column with 'cost' or 'amount'"}
    
    total = df[cost_col].sum()
    
    if service_col:
        services = df.groupby(service_col)[cost_col].sum().to_dict()
        return {"total_cost": float(total), "services": services}
    else:
        return {"total_cost": float(total), "message": "No service breakdown available"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)