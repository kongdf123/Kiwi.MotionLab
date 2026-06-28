import asyncio
import json
import random
import time
import websockets

SESSIONS = [
    ("S001", "A001"),
    ("S002", "A002")
]

async def stream():

    uri = "ws://localhost:3000/socket.io/?EIO=4&transport=websocket"

    async with websockets.connect(uri) as ws:

        while True:

            for s, a in SESSIONS:

                event = {
                    "type": "session:data",
                    "sessionId": s,
                    "athleteId": a,
                    "timestamp":
                    int(
                        time.time()
                        *
                        1000
                    ),

                    "payload": {
                        "force":
                        random.randint(
                            450,
                            950
                        )
                    }
                }

                packet = (
                    '42'
                    +
                    json.dumps(
                        [
                            'session:data',
                            event
                        ]
                    )
                )

                await ws.send(packet)

            await asyncio.sleep(.2)

def run_stream():
    asyncio.run(stream())
