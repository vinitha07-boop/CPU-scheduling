CREATE DATABASE IF NOT EXISTS cpu_scheduling_db;
USE cpu_scheduling_db;

CREATE TABLE IF NOT EXISTS processes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    run_id VARCHAR(50),
    pid INT,
    arrival_time INT,
    burst_time INT,
    priority INT
);

CREATE TABLE IF NOT EXISTS scheduling_results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    run_id VARCHAR(50),
    algorithm VARCHAR(50),
    avg_waiting_time FLOAT,
    avg_turnaround_time FLOAT,
    cpu_utilization FLOAT
);

CREATE TABLE IF NOT EXISTS ml_training_data (
    id INT AUTO_INCREMENT PRIMARY KEY,
    num_processes INT,
    avg_burst_time FLOAT,
    arrival_distribution FLOAT,
    best_algorithm VARCHAR(50)
);

-- Insert sample queries
INSERT INTO ml_training_data (num_processes, avg_burst_time, arrival_distribution, best_algorithm) VALUES 
(5, 4.5, 1.2, 'SJF'),
(3, 8.0, 0.5, 'FCFS'),
(6, 2.5, 2.5, 'RR'),
(4, 5.0, 0.8, 'Priority');
