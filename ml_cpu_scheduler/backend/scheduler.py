import sys
import json

def run_fcfs(processes):
    processes.sort(key=lambda x: x['arrival_time'])
    current_time = 0
    gantt = []
    
    for p in processes:
        if current_time < p['arrival_time']:
            current_time = p['arrival_time']
        
        start_time = current_time
        current_time += p['burst_time']
        
        p['completion_time'] = current_time
        p['turnaround_time'] = p['completion_time'] - p['arrival_time']
        p['waiting_time'] = p['turnaround_time'] - p['burst_time']
        
        gantt.append({"pid": p['pid'], "start": start_time, "end": current_time})
        
    return calculate_metrics(processes, gantt, "FCFS")

def run_sjf(processes):
    processes.sort(key=lambda x: (x['arrival_time'], x['burst_time']))
    n = len(processes)
    current_time = 0
    completed = 0
    gantt = []
    
    while completed != n:
        available = [p for p in processes if p['arrival_time'] <= current_time and 'completion_time' not in p]
        if not available:
            current_time += 1
            continue
            
        available.sort(key=lambda x: x['burst_time'])
        p = available[0]
        
        start_time = current_time
        current_time += p['burst_time']
        
        p['completion_time'] = current_time
        p['turnaround_time'] = p['completion_time'] - p['arrival_time']
        p['waiting_time'] = p['turnaround_time'] - p['burst_time']
        
        gantt.append({"pid": p['pid'], "start": start_time, "end": current_time})
        completed += 1
        
    return calculate_metrics(processes, gantt, "SJF")

def run_rr(processes, quantum=2):
    n = len(processes)
    remaining_burst = {p['pid']: p['burst_time'] for p in processes}
    current_time = 0
    completed = 0
    gantt = []
    queue = []
    
    processes.sort(key=lambda x: x['arrival_time'])
    idx = 0
    
    if idx < n and processes[idx]['arrival_time'] <= current_time:
        queue.append(processes[idx])
        idx += 1
        
    while completed != n:
        if not queue:
            if idx < n:
                current_time = processes[idx]['arrival_time']
                queue.append(processes[idx])
                idx += 1
            continue
            
        p = queue.pop(0)
        start_time = current_time
        
        execute_time = min(quantum, remaining_burst[p['pid']])
        current_time += execute_time
        remaining_burst[p['pid']] -= execute_time
        
        gantt.append({"pid": p['pid'], "start": start_time, "end": current_time})
        
        while idx < n and processes[idx]['arrival_time'] <= current_time:
            queue.append(processes[idx])
            idx += 1
            
        if remaining_burst[p['pid']] > 0:
            queue.append(p)
        else:
            p['completion_time'] = current_time
            p['turnaround_time'] = p['completion_time'] - p['arrival_time']
            p['waiting_time'] = p['turnaround_time'] - p['burst_time']
            completed += 1
            
    return calculate_metrics(processes, gantt, "RR")

def run_priority(processes):
    processes.sort(key=lambda x: (x['arrival_time'], x['priority']))
    n = len(processes)
    current_time = 0
    completed = 0
    gantt = []
    
    while completed != n:
        available = [p for p in processes if p['arrival_time'] <= current_time and 'completion_time' not in p]
        if not available:
            current_time += 1
            continue
            
        # Lower number = higher priority
        available.sort(key=lambda x: x['priority'])
        p = available[0]
        
        start_time = current_time
        current_time += p['burst_time']
        
        p['completion_time'] = current_time
        p['turnaround_time'] = p['completion_time'] - p['arrival_time']
        p['waiting_time'] = p['turnaround_time'] - p['burst_time']
        
        gantt.append({"pid": p['pid'], "start": start_time, "end": current_time})
        completed += 1
        
    return calculate_metrics(processes, gantt, "Priority")

def calculate_metrics(processes, gantt, algo_name):
    total_wt = sum(p['waiting_time'] for p in processes)
    total_tat = sum(p['turnaround_time'] for p in processes)
    n = len(processes)
    
    avg_wt = total_wt / n if n > 0 else 0
    avg_tat = total_tat / n if n > 0 else 0
    
    total_time = max(p['completion_time'] for p in processes) if n > 0 else 0
    total_burst = sum(p['burst_time'] for p in processes)
    cpu_utilization = (total_burst / total_time * 100) if total_time > 0 else 0
    
    return {
        "algorithm": algo_name,
        "avg_waiting_time": avg_wt,
        "avg_turnaround_time": avg_tat,
        "cpu_utilization": cpu_utilization,
        "gantt": gantt,
        "processes": processes
    }

if __name__ == "__main__":
    input_data = sys.stdin.read()
    try:
        data = json.loads(input_data)
        processes = data.get("processes", [])
        algo = data.get("algorithm", "FCFS")
        
        # Ensure data types
        for p in processes:
            p['pid'] = int(p['pid'])
            p['arrival_time'] = int(p['arrival_time'])
            p['burst_time'] = int(p['burst_time'])
            p['priority'] = int(p['priority'])
            
        import copy
        p_copy = copy.deepcopy(processes)
        
        if algo == "FCFS":
            result = run_fcfs(p_copy)
        elif algo == "SJF":
            result = run_sjf(p_copy)
        elif algo == "RR":
            result = run_rr(p_copy, quantum=data.get("quantum", 2))
        elif algo == "Priority":
            result = run_priority(p_copy)
        else:
            result = {"error": "Unknown algorithm"}
            
        print(json.dumps(result))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
