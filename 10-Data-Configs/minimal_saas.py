from fastapi import FastAPI, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
import pandas as pd
import io

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

@app.get("/", response_class=HTMLResponse)
async def home():
    return """
    <html><head><title>AWS Cost Analyzer</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    </head><body class="bg-light">
    <div class="container py-5">
        <h1 class="text-center mb-4">AWS Cost Analyzer SaaS</h1>
        <div class="row justify-content-center">
            <div class="col-md-6">
                <input type="file" id="file" class="form-control mb-3" accept=".csv">
                <button onclick="upload()" class="btn btn-primary w-100 mb-3">Analyze Costs</button>
                <a href="https://buy.stripe.com/test_your_link" class="btn btn-success w-100">Subscribe $29/month</a>
                <div id="result" class="mt-4"></div>
            </div>
        </div>
    </div>
    <script>
    async function upload() {
        const file = document.getElementById('file').files[0];
        if (!file) { alert('Select a file'); return; }
        
        const formData = new FormData();
        formData.append('file', file);
        
        const response = await fetch('/upload', { method: 'POST', body: formData });
        const data = await response.json();
        
        if (data?.status === 'success') {
            const { total_cost, services } = data.data;
            let html = `<h3>Total Cost: $${total_cost.toFixed(2)}</h3><ul>`;
            for (const [service, cost] of Object.entries(services)) {
                html += `<li>${service}: $${cost.toFixed(2)}</li>`;
            }
            html += '</ul>';
            document.getElementById('result').innerHTML = html;
        } else {
            document.getElementById('result').innerHTML = `<div class="alert alert-danger">Error: ${data?.detail || 'Unknown'}</div>`;
        }
    }
    </script></body></html>
    """

@app.post("/upload")
async def upload_file(file: UploadFile):
    try:
        content = await file.read()
        df = pd.read_csv(io.BytesIO(content))
        
        if 'ServiceName' not in df.columns or 'UnblendedCost' not in df.columns:
            return {"status": "error", "detail": "Invalid AWS billing file"}
        
        services = df.groupby('ServiceName')['UnblendedCost'].sum().to_dict()
        total = sum(services.values())
        
        return {
            "status": "success", 
            "data": {
                "total_cost": float(total),
                "services": {k: float(v) for k, v in services.items()}
            }
        }
    except Exception as e:
        return {"status": "error", "detail": str(e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)