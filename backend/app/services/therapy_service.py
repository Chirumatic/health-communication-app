def get_therapy_response(message: str):
    message = message.lower()
    if "sad" in message:
        return "I'm sorry you're feeling sad. Would you like to talk about it?"
    if "anxious" in message:
        return "Take a deep breath. You're not alone."
    if "happy" in message:
        return "That's great! Keep up the positive energy!"
    return "Tell me more about how you're feeling."
