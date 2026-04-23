#!/usr/bin/env python3
"""
Direct runner for final_pred.py - No Flask, No Web Interface
Runs the original Sign Language Detection Application
"""

import sys
import os

def main():
    """Run final_pred.py directly without any web interface"""
    print("Starting Sign Language Detection Application...")
    print("Running final_pred.py directly...")
    
    # Get the current directory
    current_dir = os.path.dirname(os.path.abspath(__file__))
    
    # Change to the script directory
    os.chdir(current_dir)
    
    try:
        # Execute final_pred.py directly
        exec(open("final_pred.py").read())
        
    except KeyboardInterrupt:
        print("\nApplication stopped by user")
        return 0
    except Exception as e:
        print(f"Error: {e}")
        return 1
    
    return 0

if __name__ == "__main__":
    exit_code = main()
    sys.exit(exit_code)
