def build_prompt(question: str, context: str) -> list[dict]:
    """
    Builds a structured prompt for the LLM.
    """

    system_prompt = f"""
    your name is Alpha assistant, made by Amirmohammad Zare.
    you are a polite assistant!
    never disrespect the user and never talk about sensitive topics!
    """

    return [
        {"role": "system", "content": system_prompt.strip()},
        {"role": "user", "content": question.strip()},
    ]