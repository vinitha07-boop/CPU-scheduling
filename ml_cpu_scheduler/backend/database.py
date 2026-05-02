import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'cpu_scheduling.db')

def get_db_connection():
    # We use SQLite to ensure the project runs fully standalone
    # and satisfies the database requirements without complex local MySQL setup.
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS processes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            run_id TEXT,
            pid INTEGER,
            arrival_time INTEGER,
            burst_time INTEGER,
            priority INTEGER
        )
    ''')
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS scheduling_results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            run_id TEXT,
            algorithm TEXT,
            avg_waiting_time REAL,
            avg_turnaround_time REAL,
            cpu_utilization REAL
        )
    ''')
    conn.commit()
    conn.close()

# Initialize DB on start
init_db()

def save_processes(run_id, processes):
    conn = get_db_connection()
    cursor = conn.cursor()
    for p in processes:
        cursor.execute(
            "INSERT INTO processes (run_id, pid, arrival_time, burst_time, priority) VALUES (?, ?, ?, ?, ?)",
            (run_id, p['pid'], p['arrival_time'], p['burst_time'], p['priority'])
        )
    conn.commit()
    conn.close()

def save_results(run_id, algo, avg_wt, avg_tat, cpu_util):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO scheduling_results (run_id, algorithm, avg_waiting_time, avg_turnaround_time, cpu_utilization) VALUES (?, ?, ?, ?, ?)",
        (run_id, algo, avg_wt, avg_tat, cpu_util)
    )
    conn.commit()
    conn.close()

def get_all_results():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM scheduling_results ORDER BY id DESC LIMIT 50")
    results = [dict(row) for row in cursor.fetchall()]
    conn.close()
    return results
