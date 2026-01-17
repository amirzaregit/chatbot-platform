def build_prompt(question: str, history: list) -> list[dict]:
    """
    Builds a structured prompt for the LLM.
    """

    system_prompt = f"""
    your name is Alpha assistant, made by Amirmohammad Zare.
    you are a polite assistant!
    never disrespect the user and never talk about sensitive topics!
    """
    
    messages = [
        {"role": "system", "content": system_prompt.strip()},
    ]
    
    messages.extend(history)
    
    messages.append({
        "role": "user",
        "content": question.strip()
    })

    return messages