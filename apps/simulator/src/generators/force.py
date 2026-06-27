import random

base = 700

def generate_force():
    noise = random.randint(-120, 120)
    spike = random.randint(0, 1) * random.randint(50, 200)

    return base + noise + spike
