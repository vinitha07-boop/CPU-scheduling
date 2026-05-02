from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import subprocess
import json
import uuid
import os
from ml_model import predict_best_algorithm
from database import save_processes, save_results, get_all_results

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ProcessItem(BaseModel):
    pid: int
    arrival_time: int
    burst_time: int
    priority: int

class SchedulingRequest(BaseModel):
    algorithm: str
    quantum: int = 2
    processes: list[ProcessItem]

class PredictRequest(BaseModel):
    num_processes: int
    avg_burst_time: float
    arrival_distribution: float

@app.get("/")
def read_root():
    return {"message": "CPU Scheduler API Backend is up and running!"}

@app.post("/run-scheduling")
def run_scheduling(req: SchedulingRequest):
    run_id = str(uuid.uuid4())
    
    # Save processes to DB
    processes_dict = [p.dict() for p in req.processes]
    save_processes(run_id, processes_dict)
    
    # Prepare input for Python/C simulator
    input_data = {
        "algorithm": req.algorithm,
        "quantum": req.quantum,
        "processes": processes_dict
    }
    
    # We will use python subprocess to call scheduler.py as fallback for C
    try:
        current_dir = os.path.dirname(os.path.abspath(__file__))
        script_path = os.path.join(current_dir, "scheduler.py")
        
        process = subprocess.Popen(
            ["python", script_path],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )
        
        stdout, stderr = process.communicate(input=json.dumps(input_data))
        
        if process.returncode != 0:
            raise HTTPException(status_code=500, detail=f"Scheduler error: {stderr}")
            
        result = json.loads(stdout)
        if "error" in result:
            raise HTTPException(status_code=400, detail=result["error"])
            
        # Save results to DB
        save_results(
            run_id,
            result["algorithm"],
            result["avg_waiting_time"],
            result["avg_turnaround_time"],
            result["cpu_utilization"]
        )
        
        result["run_id"] = run_id
        return result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict")
def predict(req: PredictRequest):
    best_algo = predict_best_algorithm(req.num_processes, req.avg_burst_time, req.arrival_distribution)
    return {"best_algorithm": best_algo}

@app.get("/get-results")
def fetch_results():
    return {"results": get_all_results()}
