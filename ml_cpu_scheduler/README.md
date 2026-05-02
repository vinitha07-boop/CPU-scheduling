# ML-Based CPU Scheduling Optimization

A full-stack project simulating CPU scheduling algorithms (FCFS, SJF, RR, Priority), tracking results in MySQL, and predicting the best algorithm using Machine Learning.

## Technology Stack
- **Frontend**: React.js, Tailwind CSS, Recharts, Vite
- **Backend**: Python (FastAPI)
- **Machine Learning**: Scikit-learn, Pandas
- **OS Module**: C Language (with Python fallback if GCC is unavailable)
- **Database**: MySQL

## Folder Structure
```
.
├── backend/
│   ├── app.py              # FastAPI server
│   ├── database.py         # MySQL connection & queries
│   ├── ml_model.py         # Random Forest model training & prediction
│   ├── scheduler.c         # C implementation of scheduling
│   ├── scheduler.py        # Python subprocess wrapper & fallback
│   └── requirements.txt    # Python dependencies
├── database/
│   └── schema.sql          # MySQL database schema & sample inserts
├── frontend/
│   ├── src/                # React App source code
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

## Setup Instructions

### 1. Database Setup (MySQL)
1. Ensure MySQL server is running locally (e.g., via XAMPP or native service).
2. Create the database by running the `database/schema.sql` script:
   ```sql
   source database/schema.sql;
   ```
3. Update `backend/database.py` with your MySQL credentials (if they differ from `root` with no password).

### 2. Backend Setup
1. Open a terminal in the `backend` folder.
2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. *(Optional)* Compile the C program if GCC is installed:
   ```bash
   gcc scheduler.c -o scheduler
   ```
4. Start the FastAPI server:
   ```bash
   uvicorn app:app --reload --port 8000
   ```
   *Note: The backend will automatically train the ML model on startup if it hasn't been trained yet.*

### 3. Frontend Setup
1. Open a new terminal in the `frontend` folder.
2. Install Node dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the displayed local URL in your browser to access the beautiful dashboard.

## Features
- **Simulation**: Configure processes, select algorithm, and get real-time Gantt Chart visualizations.
- **Analytics**: View historical scheduling results from MySQL and compare algorithm performance.
- **ML Predictor**: Input workload characteristics to get AI-recommended algorithms.
