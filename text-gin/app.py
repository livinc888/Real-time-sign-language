import subprocess
import os
from flask import Flask

app = Flask(__name__)
process = None

# 👉 Your real project folder (use ONE path consistently)
PROJECT_DIR = r"C:\FinalYearProjectmain\text-gin"

# 👉 Your venv python
PYTHON_EXE = r"C:\FinalYearProjectmain\text-gin\asl_env\Scripts\python.exe"

# Optional: test route (opens once via blocking call)
@app.route("/")
def run_script():
    result = subprocess.run(
        [PYTHON_EXE, "final_pred.py"],
        cwd=PROJECT_DIR,
        capture_output=True,
        text=True
    )

    if result.returncode != 0:
        return f"<h2>Error:</h2><pre>{result.stderr}</pre>"

    return "Sign to Text started successfully"


# 👉 This is what your button calls
@app.route('/start')
def start():
    global process

    # Start only if not already running
    if process is None or process.poll() is not None:
        process = subprocess.Popen(
            [PYTHON_EXE, "final_pred.py"],
            cwd=PROJECT_DIR
        )
        return "Started"

    return "Already running"


# 👉 Allow your frontend (port 5500) to call Flask (port 5000)
@app.after_request
def after_request(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Headers'] = '*'
    response.headers['Access-Control-Allow-Methods'] = '*'
    return response

if __name__ == "__main__":
    app.run(port=5000, debug=False, use_reloader=False)