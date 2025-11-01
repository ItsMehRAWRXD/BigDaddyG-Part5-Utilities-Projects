from fastapi import FastAPI, UploadFile
from fastapi.responses import HTMLResponse
import pandas as pd
import io

app = FastAPI()

@app.get("/", response_class=HTMLResponse)
async def home():
    return """
    <h1>AWS Cost Analyzer</h1>
    <form action="/upload" enctype="multipart/form-data" method="post">
        <input type="file" name="file">
        <button type="submit">Analyze</button>
    </form>
    """

@app.post("/upload")
async def upload_file(file: UploadFile):
    content = await file.read()
    df = pd.read_csv(io.BytesIO(content))
    total = df['UnblendedCost'].sum()
    return {"status": "success", "data": {"total_cost": float(total)}}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, port=8000)
