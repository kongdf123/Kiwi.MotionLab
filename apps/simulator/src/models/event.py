from dataclasses import dataclass

@dataclass
class SessionEvent:
    type: str
    sessionId: str
    timestamp: int
    payload: dict
