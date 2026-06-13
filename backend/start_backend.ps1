#!/usr/bin/env pwsh
# SmartAg Ops — Start Backend
# Run from project root: .\backend\start_backend.ps1

$Root = Split-Path $PSScriptRoot -Parent
$Backend = $PSScriptRoot

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  SmartAg Ops — Backend Startup" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Check Python
try {
    $pyVersion = python --version 2>&1
    Write-Host "✓ Python: $pyVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Python not found. Install Python 3.11+ from python.org" -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host ""
Write-Host "[1/3] Installing Python dependencies..." -ForegroundColor Yellow
Set-Location $Backend
python -m pip install -r requirements.txt -q
if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ pip install failed." -ForegroundColor Red
    exit 1
}
Write-Host "✓ Dependencies installed." -ForegroundColor Green

# Check datasets
Write-Host ""
Write-Host "[2/3] Checking datasets..." -ForegroundColor Yellow
$datasets = @(
    "agmarknet_india_historical_prices_2024_2025.csv",
    "India Agriculture Crop Production.csv",
    "india_2000_2024_daily_weather.csv"
)
$allOk = $true
foreach ($f in $datasets) {
    $path = Join-Path $Root "datasets" $f
    if (Test-Path $path) {
        $size = [math]::Round((Get-Item $path).Length / 1MB, 1)
        Write-Host "  ✓ $f ($size MB)" -ForegroundColor Green
    } else {
        Write-Host "  ✗ MISSING: $f" -ForegroundColor Red
        $allOk = $false
    }
}
if (-not $allOk) {
    Write-Host ""
    Write-Host "  ⚠ Some datasets missing — API may return partial data." -ForegroundColor Yellow
}

# Start server
Write-Host ""
Write-Host "[3/3] Starting FastAPI on http://127.0.0.1:8000 ..." -ForegroundColor Yellow
Write-Host "  Note: First run parses CSVs and builds a parquet cache (~30-60s)." -ForegroundColor Gray
Write-Host "  Subsequent starts are instant." -ForegroundColor Gray
Write-Host ""
Write-Host "  Press Ctrl+C to stop." -ForegroundColor Gray
Write-Host ""

Set-Location $Root
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000 --app-dir backend
