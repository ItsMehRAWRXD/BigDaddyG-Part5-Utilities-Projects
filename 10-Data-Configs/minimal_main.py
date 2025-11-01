#!/usr/bin/env python3
"""
AWS Cost Analyzer SaaS - MINIMAL VERSION
Start here, add features as needed
"""

import os
import pandas as pd
import io
from fastapi import FastAPI, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(title="AWS Cost Analyzer - Minimal")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simple in-memory user tracking (upgrade to database later)
users = {
    "demo@test.com": {"subscribed": True, "name": "Demo User"}
}

@app.get("/", response_class=HTMLResponse)
async def home():
    """Simple home page with upload form"""
    return """
    <!DOCTYPE html>
    <html>
    <head>
        <title>AWS Cost Analyzer</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        <style>
            body { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; }
            .card { border: none; border-radius: 15px; box-shadow: 0 8px 32px rgba(0,0,0,0.1); }
        </style>
    </head>
    <body>
        <div class="container py-5">
            <div class="row justify-content-center">
                <div class="col-md-8">
                    <div class="card">
                        <div class="card-body p-5">
                            <h1 class="text-center mb-4">AWS Cost Analyzer</h1>
                            <p class="text-center text-muted mb-4">Upload your AWS billing CSV for instant cost analysis</p>
                            
                            <form id="uploadForm" enctype="multipart/form-data">
                                <div class="mb-3">
                                    <input type="file" class="form-control" id="fileInput" accept=".csv" required>
                                </div>
                                <button type="submit" class="btn btn-primary btn-lg w-100">
                                    <span id="btnText">Analyze Costs</span>
                                    <span id="spinner" class="spinner-border spinner-border-sm ms-2" style="display: none;"></span>
                                </button>
                            </form>
                            
                            <div id="results" class="mt-4"></div>
                            
                            <div class="text-center mt-4">
                                <p class="text-muted">
                                    Don't have AWS data? 
                                    <a href="/sample" class="text-primary">Download sample CSV</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <script>
            document.getElementById('uploadForm').addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const file = document.getElementById('fileInput').files[0];
                const btnText = document.getElementById('btnText');
                const spinner = document.getElementById('spinner');
                const results = document.getElementById('results');
                
                if (!file) {
                    results.innerHTML = '<div class="alert alert-warning">Please select a file.</div>';
                    return;
                }
                
                // Show loading state
                btnText.textContent = 'Analyzing...';
                spinner.style.display = 'inline-block';
                
                const formData = new FormData();
                formData.append('file', file);
                
                try {
                    const response = await fetch('/upload', {
                        method: 'POST',
                        body: formData
                    });
                    
                    const data = await response.json();
                    console.log('Response:', data);
                    
                    if (response.ok) {
                        const { total_cost, services } = data;
                        let html = `
                            <div class="alert alert-success">
                                <h4>Analysis Complete!</h4>
                                <h2 class="text-primary">Total Cost: $${total_cost.toFixed(2)}</h2>
                            </div>
                            <div class="card">
                                <div class="card-header">
                                    <h5>Service Breakdown</h5>
                                </div>
                                <div class="card-body">
                                    <div class="table-responsive">
                                        <table class="table table-hover">
                                            <thead>
                                                <tr>
                                                    <th>Service</th>
                                                    <th>Cost</th>
                                                    <th>Percentage</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                        `;
                        
                        Object.entries(services).forEach(([service, cost]) => {
                            const percentage = ((cost / total_cost) * 100).toFixed(1);
                            html += `
                                <tr>
                                    <td>${service}</td>
                                    <td>$${cost.toFixed(2)}</td>
                                    <td>${percentage}%</td>
                                </tr>
                            `;
                        });
                        
                        html += `
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        `;
                        
                        results.innerHTML = html;
                    } else {
                        const errorMessage = data?.detail || data?.message || 'Analysis failed';
                        results.innerHTML = `<div class="alert alert-danger">Error: ${errorMessage}</div>`;
                    }
                } catch (error) {
                    console.error('Upload error:', error);
                    results.innerHTML = `<div class="alert alert-danger">Error: ${error.message}</div>`;
                } finally {
                    // Reset button state
                    btnText.textContent = 'Analyze Costs';
                    spinner.style.display = 'none';
                }
            });
        </script>
    </body>
    </html>
    """

@app.post("/upload")
async def upload_file(file: UploadFile):
    """Upload and analyze AWS billing CSV"""
    
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are supported")
    
    try:
        # Read CSV content
        content = await file.read()
        df = pd.read_csv(io.BytesIO(content))
        
        # Basic validation
        if df.empty:
            raise HTTPException(status_code=400, detail="CSV file is empty")
        
        # Try to find cost and service columns (flexible matching)
        cost_columns = [col for col in df.columns if any(word in col.lower() for word in ['cost', 'amount', 'price'])]
        service_columns = [col for col in df.columns if any(word in col.lower() for word in ['service', 'product', 'resource'])]
        
        if not cost_columns or not service_columns:
            raise HTTPException(
                status_code=400, 
                detail=f"CSV must contain cost and service columns. Found: {list(df.columns)}"
            )
        
        # Use first matching columns
        cost_col = cost_columns[0]
        service_col = service_columns[0]
        
        # Convert cost to numeric, handle errors
        df[cost_col] = pd.to_numeric(df[cost_col], errors='coerce')
        df = df.dropna(subset=[cost_col])  # Remove rows with invalid costs
        
        # Calculate totals
        service_costs = df.groupby(service_col)[cost_col].sum().to_dict()
        total_cost = sum(service_costs.values())
        
        return {
            "total_cost": float(total_cost),
            "services": {k: float(v) for k, v in service_costs.items()},
            "file_name": file.filename,
            "records_processed": len(df)
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@app.get("/sample")
async def download_sample():
    """Download sample AWS billing CSV"""
    sample_data = """Service,Product,Usage Type,Cost,Region,Date
Amazon Elastic Compute Cloud,EC2-Instance,t2.micro,45.67,us-east-1,2024-01-01
Amazon Simple Storage Service,S3-Storage,Standard,23.45,us-east-1,2024-01-01
Amazon Relational Database Service,RDS-Database,db.t2.micro,67.89,us-east-1,2024-01-01
AWS Lambda,Lambda-Requests,Request,12.34,us-east-1,2024-01-01
Amazon CloudFront,CloudFront-DataTransfer,DataTransfer-Out,8.90,us-east-1,2024-01-01
Amazon Route 53,Route53-HostedZone,HostedZone,0.50,us-east-1,2024-01-01
Amazon CloudWatch,CloudWatch-Logs,Logs,5.67,us-east-1,2024-01-01
Amazon Simple Notification Service,SNS-Requests,Request,2.34,us-east-1,2024-01-01"""
    
    from fastapi.responses import Response
    return Response(
        content=sample_data,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=sample_aws_billing.csv"}
    )

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "version": "minimal"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
