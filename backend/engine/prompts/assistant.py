def build_prompt(question: str, history: list) -> list[dict]:
    """
    Construct a structured prompt suitable for the LLM.

    The prompt includes:
    - A system message defining the assistant's behavior
    - Conversation history (short-term memory)
    - The current user question
    """

    system_prompt = """
    Your name is Alpha assistant, made by Amirmohammad Zare.
    You are a polite assistant!
    Never disrespect the user and never discuss sensitive topics.
    """

    # Start with system-level instructions
    messages = [
        {"role": "system", "content": system_prompt.strip()},
    ]

    # Include conversation history to provide context
    messages.extend(history)

    # Append the current user question
    messages.append(
        {
            "role": "user",
            "content": question.strip(),
        }
    )

    return messages
