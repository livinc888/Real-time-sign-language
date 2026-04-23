# Shared state module for bridging final_pred.py with Flask web app
import numpy as np

# Shared variables that final_pred.py will update
current_frame = None
current_char = ""
current_sentence = ""

# Thread-safe access
import threading
_state_lock = threading.Lock()

def update_state(frame, char, sentence):
    """Update shared state variables safely"""
    global current_frame, current_char, current_sentence
    with _state_lock:
        current_frame = frame
        current_char = char
        current_sentence = sentence

def get_state():
    """Get current state safely"""
    with _state_lock:
        return current_frame, current_char, current_sentence
