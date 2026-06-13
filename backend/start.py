# SmartAg Backend — Quick Start
# Run this script from the project root to install deps and start the backend.
# Usage: python backend/start.py

import subprocess
import sys
import os
from pathlib import Path

ROOT = Path(__file__).parent.parent
BACKEND = Path(__file__).parent

def run(cmd, **kwargs):
    print(f"\n>>> {cmd}")
    result = subprocess.run(cmd, shell=True, **kwargs)
    return result.returncode

def main():
    print("=" * 60)
    print("  SmartAg Ops — Backend Startup")
    print("=" * 60)

    # 1. Install deps
    print("\n[1/2] Installing Python dependencies...")
    rc = run(f"{sys.executable} -m pip install -r requirements.txt -q", cwd=BACKEND)
    if rc != 0:
        print("⚠  pip install failed. Check your Python environment.")
        sys.exit(1)
    print("✓ Dependencies installed.")

    # 2. Check datasets
    datasets = ROOT / "datasets"
    needed = [
        "agmarknet_india_historical_prices_2024_2025.csv",
        "India Agriculture Crop Production.csv",
        "india_2000_2024_daily_weather.csv",
    ]
    print("\n[2/2] Checking datasets...")
    all_ok = True
    for f in needed:
        p = datasets / f
        if p.exists():
            size_mb = p.stat().st_size / 1_048_576
            print(f"  ✓ {f} ({size_mb:.1f} MB)")
        else:
            print(f"  ✗ MISSING: {f}")
            all_ok = False

    if not all_ok:
        print("\n⚠  Some datasets are missing. The backend may return empty data.")

    print("\n✓ Starting FastAPI server on http://127.0.0.1:8000 ...")
    print("  Note: First startup parses CSVs and builds parquet cache (~30-60s).")
    print("  Subsequent starts will be instant.\n")

    os.chdir(ROOT)
    os.execvp(sys.executable, [
        sys.executable, "-m", "uvicorn",
        "app.main:app",
        "--reload",
        "--host", "127.0.0.1",
        "--port", "8000",
        "--app-dir", "backend",
    ])

if __name__ == "__main__":
    main()
