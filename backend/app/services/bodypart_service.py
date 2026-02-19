# Simple keyword-based detection for MVP
BODY_PARTS = {
    "head": ["head", "headache"],
    "chest": ["chest", "heart"],
    "stomach": ["stomach", "belly", "abdomen"],
    "leg": ["leg", "knee"],
    "arm": ["arm", "hand"],
    "back": ["back"],
    "throat": ["throat", "neck"],
}

def detect_body_part(text: str):
    text = text.lower()
    for part, keywords in BODY_PARTS.items():
        for word in keywords:
            if word in text:
                return part
    return None
