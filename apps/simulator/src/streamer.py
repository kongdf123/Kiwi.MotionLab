import random
import socketio
import time

sio = socketio.Client()

SESSIONS = [
    ("S001", "A001"),
    ("S002", "A002")
]


@sio.event
def connect():
    print("connected")


@sio.event
def disconnect():
    print("disconnected")


def run_stream():

    sio.connect(
        "http://localhost:3000",
        transports=["websocket"]
    )

    print("streaming...")

    while True:

        for session_id, athlete_id in SESSIONS:

            payload = {
                "type": "session:data",

                "sessionId": session_id,

                "athleteId": athlete_id,

                "timestamp":
                int(
                    time.time()
                    * 1000
                ),

                "payload": {
                    "force":
                    random.randint(
                        450,
                        950
                    )
                }
            }

            sio.emit(
                "session:data",
                payload
            )

        time.sleep(0.2)
