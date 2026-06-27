import asyncio
import json
import time
import random
import websockets

from src.generators.force import generate_force

SESSION_ID = "S001"

async def stream():
    uri = "ws://localhost:3000"

    async with websockets.connect(uri) as ws:

        while True:
            event = {
                "type": "session:data",
                "sessionId": SESSION_ID,
                "timestamp": int(time.time() * 1000),
                "payload": {
                    "force": generate_force()
                }
            }

            await ws.send(json.dumps(event))

            await asyncio.sleep(0.1)  # 10Hz

def run_stream():
    asyncio.run(stream())
