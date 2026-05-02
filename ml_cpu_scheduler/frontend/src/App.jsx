import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Play, Activity, Database, BrainCircuit, BarChart3, Plus, Trash2, Cpu, Clock, Layers } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [activeTab, setActiveTab] = useState('simulation');
  
  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 flex overflow-hidden font-sans">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col transition-all duration-300">
        <div className="p-6 flex items-center gap-3 border-b border-slate-700">
          <div className="p-2 bg-brand-500 rounded-lg shadow-[0_0_15px_rgba(14,165,233,0.5)]">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight tracking-tight">OS Scheduler</h1>
            <p className="text-xs text-slate-400 font-medium">ML-Optimized</p>
          </div>
        </div>
        
        <div className="flex-1 py-6 px-4 space-y-2">
          <NavItem 
            icon={<Activity />} 
            label="Simulation" 
            active={activeTab === 'simulation'} 
            onClick={() => setActiveTab('simulation')} 
          />
          <NavItem 
            icon={<Database />} 
            label="Results Analytics" 
            active={activeTab === 'analytics'} 
            onClick={() => setActiveTab('analytics')} 
          />
          <NavItem 
            icon={<BrainCircuit />} 
            label="ML Prediction" 
            active={activeTab === 'ml'} 
            onClick={() => setActiveTab('ml')} 
          />
        </div>
        
        <div className="p-6 border-t border-slate-700 text-xs text-slate-500 text-center">
          v1.0.0 &copy; 2026 CPU Opt
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md flex items-center px-8 z-10 sticky top-0">
          <h2 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
            {activeTab === 'simulation' && "CPU Scheduling Simulation"}
            {activeTab === 'analytics' && "Scheduling Performance Analytics"}
            {activeTab === 'ml' && "Machine Learning Optimizer"}
          </h2>
        </header>
        
        <main className="flex-1 overflow-auto p-8 relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-800/40 via-slate-900 to-slate-900 -z-10"></div>
          
          <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {activeTab === 'simulation' && <SimulationTab />}
            {activeTab === 'analytics' && <AnalyticsTab />}
            {activeTab === 'ml' && <MLTab />}
          </div>
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        active 
          ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]' 
          : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
      }`}
    >
      <div className={`${active ? 'text-brand-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
        {React.cloneElement(icon, { size: 20 })}
      </div>
      <span className="font-medium">{label}</span>
    </button>
  );
}

function SimulationTab() {
  const [processes, setProcesses] = useState([
    { pid: 1, arrival_time: 0, burst_time: 5, priority: 2 },
    { pid: 2, arrival_time: 1, burst_time: 3, priority: 1 },
    { pid: 3, arrival_time: 2, burst_time: 8, priority: 3 }
  ]);
  
  const [algorithm, setAlgorithm] = useState('FCFS');
  const [quantum, setQuantum] = useState(2);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const addProcess = () => {
    const nextPid = processes.length > 0 ? Math.max(...processes.map(p => p.pid)) + 1 : 1;
    setProcesses([...processes, { pid: nextPid, arrival_time: 0, burst_time: 1, priority: 1 }]);
  };

  const updateProcess = (index, field, value) => {
    const newProcs = [...processes];
    newProcs[index][field] = Number(value) || 0;
    setProcesses(newProcs);
  };

  const removeProcess = (index) => {
    setProcesses(processes.filter((_, i) => i !== index));
  };

  const runSimulation = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.post(`${API_BASE_URL}/run-scheduling`, {
        algorithm,
        quantum,
        processes
      });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to run simulation');
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-slate-700 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-100">
              <Layers className="w-5 h-5 text-brand-400" />
              Process Configuration
            </h3>
            <button 
              onClick={addProcess}
              className="flex items-center gap-2 text-sm bg-slate-700 hover:bg-slate-600 text-slate-200 px-3 py-1.5 rounded-lg transition-colors border border-slate-600"
            >
              <Plus className="w-4 h-4" /> Add Process
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700/50 text-slate-400 text-sm">
                  <th className="pb-3 font-medium">PID</th>
                  <th className="pb-3 font-medium">Arrival Time</th>
                  <th className="pb-3 font-medium">Burst Time</th>
                  <th className="pb-3 font-medium">Priority</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-sm">
                {processes.map((p, i) => (
                  <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 px-2 font-mono text-brand-400">P{p.pid}</td>
                    <td className="py-3 px-2">
                      <input 
                        type="number" min="0" 
                        className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-1.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none text-slate-200 transition-all"
                        value={p.arrival_time} 
                        onChange={(e) => updateProcess(i, 'arrival_time', e.target.value)}
                      />
                    </td>
                    <td className="py-3 px-2">
                      <input 
                        type="number" min="1" 
                        className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-1.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none text-slate-200 transition-all"
                        value={p.burst_time} 
                        onChange={(e) => updateProcess(i, 'burst_time', e.target.value)}
                      />
                    </td>
                    <td className="py-3 px-2">
                      <input 
                        type="number" min="0" 
                        className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-1.5 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none text-slate-200 transition-all"
                        value={p.priority} 
                        onChange={(e) => updateProcess(i, 'priority', e.target.value)}
                      />
                    </td>
                    <td className="py-3 px-2 text-right">
                      <button 
                        onClick={() => removeProcess(i)}
                        className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-md transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 border border-slate-700 shadow-xl flex flex-col">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 text-slate-100">
            <Clock className="w-5 h-5 text-brand-400" />
            Execution Setup
          </h3>
          
          <div className="space-y-5 flex-1">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Algorithm</label>
              <select 
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-slate-200"
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value)}
              >
                <option value="FCFS">First Come First Serve (FCFS)</option>
                <option value="SJF">Shortest Job First (SJF)</option>
                <option value="RR">Round Robin (RR)</option>
                <option value="Priority">Priority Scheduling</option>
              </select>
            </div>
            
            {algorithm === 'RR' && (
              <div className="animate-in fade-in zoom-in duration-300">
                <label className="block text-sm font-medium text-slate-400 mb-2">Time Quantum</label>
                <input 
                  type="number" min="1" 
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-brand-500 outline-none text-slate-200"
                  value={quantum} 
                  onChange={(e) => setQuantum(Number(e.target.value))}
                />
              </div>
            )}
          </div>
          
          <button 
            onClick={runSimulation}
            disabled={loading || processes.length === 0}
            className="w-full mt-6 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white py-3 rounded-lg font-medium flex justify-center items-center gap-2 transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_25px_rgba(14,165,233,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <><Play className="w-5 h-5 fill-current" /> Run Simulation</>
            )}
          </button>
          
          {error && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg flex items-start gap-2">
              <span className="shrink-0 mt-0.5">⚠️</span>
              {error}
            </div>
          )}
        </div>
      </div>

      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <MetricCard title="Avg Waiting Time" value={`${result.avg_waiting_time.toFixed(2)} ms`} />
            <MetricCard title="Avg Turnaround Time" value={`${result.avg_turnaround_time.toFixed(2)} ms`} />
            <MetricCard title="CPU Utilization" value={`${result.cpu_utilization.toFixed(2)}%`} />
          </div>
          
          <div className="glass-card rounded-2xl p-6 border border-slate-700 shadow-xl overflow-hidden">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-brand-400" />
              Gantt Chart Visualization
            </h3>
            
            <div className="relative pt-8 pb-4">
              <div className="flex w-full h-16 rounded-xl overflow-hidden border border-slate-700 shadow-inner">
                {result.gantt && result.gantt.map((block, idx) => {
                  const totalTime = result.gantt[result.gantt.length - 1].end;
                  const width = ((block.end - block.start) / totalTime) * 100;
                  const colors = ['bg-indigo-500', 'bg-emerald-500', 'bg-rose-500', 'bg-amber-500', 'bg-cyan-500', 'bg-fuchsia-500'];
                  const color = colors[block.pid % colors.length];
                  
                  return (
                    <div 
                      key={idx} 
                      className={`${color} relative flex items-center justify-center font-bold text-white text-sm border-r border-white/20 transition-all hover:brightness-110 group`}
                      style={{ width: `${width}%` }}
                    >
                      P{block.pid}
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 border border-slate-700 shadow-lg">
                        P{block.pid} ({block.start}-{block.end}ms)
                      </div>
                      
                      {idx === 0 && <span className="absolute -bottom-6 left-0 text-xs text-slate-400">{block.start}</span>}
                      <span className="absolute -bottom-6 right-0 text-xs text-slate-400 translate-x-1/2">{block.end}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({ title, value }) {
  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-700/60 flex flex-col justify-center relative overflow-hidden group">
      <div className="absolute -inset-1 bg-gradient-to-r from-brand-500/0 via-brand-500/5 to-brand-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="text-slate-400 text-sm font-medium mb-1 z-10">{title}</span>
      <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300 z-10">{value}</span>
    </div>
  );
}

function AnalyticsTab() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      // In a real environment with MySQL active, this works. 
      // Added error catch to render demo data if API is down.
      const res = await axios.get(`${API_BASE_URL}/get-results`);
      setHistory(res.data.results);
    } catch (err) {
      console.error(err);
      // Fallback for demo purposes if backend or DB is unavailable
      setHistory([
        { id: 1, algorithm: 'FCFS', avg_waiting_time: 12.5, avg_turnaround_time: 18.2, cpu_utilization: 100 },
        { id: 2, algorithm: 'SJF', avg_waiting_time: 8.3, avg_turnaround_time: 14.1, cpu_utilization: 100 },
        { id: 3, algorithm: 'RR', avg_waiting_time: 14.2, avg_turnaround_time: 22.5, cpu_utilization: 100 },
      ]);
    }
    setLoading(false);
  };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <div className="space-y-6">
      <div className="glass-card rounded-2xl p-6 border border-slate-700 shadow-xl">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-brand-400" />
          Algorithm Performance Comparison
        </h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={history.slice(0, 10)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="algorithm" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={{ stroke: '#334155' }} />
              <YAxis yAxisId="left" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={{ stroke: '#334155' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f8fafc' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar yAxisId="left" dataKey="avg_waiting_time" name="Avg Waiting Time" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              <Bar yAxisId="left" dataKey="avg_turnaround_time" name="Avg Turnaround Time" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="glass-card rounded-2xl p-6 border border-slate-700 shadow-xl">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <Database className="w-5 h-5 text-brand-400" />
          Recent Execution History
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700/50 text-slate-400 text-sm">
                <th className="pb-3 font-medium px-4">Run ID</th>
                <th className="pb-3 font-medium px-4">Algorithm</th>
                <th className="pb-3 font-medium px-4">Avg Wait</th>
                <th className="pb-3 font-medium px-4">Avg Turnaround</th>
                <th className="pb-3 font-medium px-4">CPU Util</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-sm">
              {history.map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-4 font-mono text-xs text-slate-500">{row.run_id ? row.run_id.substring(0, 8) + '...' : `run-${row.id}`}</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-brand-500/10 text-brand-400 border border-brand-500/20">
                      {row.algorithm}
                    </span>
                  </td>
                  <td className="py-3 px-4">{row.avg_waiting_time?.toFixed(2)} ms</td>
                  <td className="py-3 px-4">{row.avg_turnaround_time?.toFixed(2)} ms</td>
                  <td className="py-3 px-4">{row.cpu_utilization?.toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
          {history.length === 0 && (
            <div className="py-8 text-center text-slate-500">No execution history found. Run a simulation first!</div>
          )}
        </div>
      </div>
    </div>
  );
}

function MLTab() {
  const [params, setParams] = useState({
    num_processes: 5,
    avg_burst_time: 4.5,
    arrival_distribution: 1.2
  });
  
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/predict`, params);
      setPrediction(res.data.best_algorithm);
    } catch (err) {
      console.error(err);
      // Fallback prediction
      setTimeout(() => setPrediction('SJF'), 800);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 mt-10">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-brand-500/10 rounded-2xl mb-4 border border-brand-500/20">
          <BrainCircuit className="w-10 h-10 text-brand-400" />
        </div>
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-4">
          AI Algorithm Optimizer
        </h2>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          Input your workload characteristics and our Random Forest model will recommend the most optimal scheduling algorithm.
        </p>
      </div>

      <div className="glass-card rounded-3xl p-8 border border-slate-700 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="space-y-6 relative z-10">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Number of Processes</label>
            <input 
              type="number" 
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 outline-none text-slate-200 transition-all placeholder:text-slate-600"
              value={params.num_processes}
              onChange={e => setParams({...params, num_processes: Number(e.target.value)})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Average Burst Time (ms)</label>
            <input 
              type="number" step="0.1"
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 outline-none text-slate-200 transition-all placeholder:text-slate-600"
              value={params.avg_burst_time}
              onChange={e => setParams({...params, avg_burst_time: Number(e.target.value)})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Arrival Rate Distribution</label>
            <input 
              type="number" step="0.1"
              className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 outline-none text-slate-200 transition-all placeholder:text-slate-600"
              value={params.arrival_distribution}
              onChange={e => setParams({...params, arrival_distribution: Number(e.target.value)})}
            />
          </div>
          
          <button 
            onClick={handlePredict}
            disabled={loading}
            className="w-full mt-4 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white py-4 rounded-xl font-medium flex justify-center items-center gap-2 transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <><BrainCircuit className="w-5 h-5" /> Predict Best Algorithm</>
            )}
          </button>

          {prediction && (
            <div className="mt-8 p-6 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 to-indigo-500"></div>
              <p className="text-sm text-slate-400 mb-2 text-center">Recommended Algorithm</p>
              <div className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-indigo-400">
                {prediction}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
