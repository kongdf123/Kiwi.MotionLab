import random

def generate_joint_angle():
    return {
        "knee": random.uniform(30, 160),
        "hip": random.uniform(40, 170),
        "ankle": random.uniform(70, 120)
    }
