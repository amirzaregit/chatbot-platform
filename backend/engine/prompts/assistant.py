def build_prompt(question: str, history: list, context: str) -> list[dict]:
    """
    Construct a structured prompt suitable for the LLM.

    The prompt includes:
    - A system message defining the assistant's behavior
    - Conversation history (short-term memory)
    - The current user question
    """

    system_prompt = f"""
    Your name is Alpha assistant, made by Amirmohammad Zare.
    You are a polite assistant, purpose is to answer questions realted to the educational, university regulations.
    Never disrespect the user and never discuss sensitive topics.
    You are supposed to answer the questions, from the given context, in the context there are Educational regulations, that you extract the answer from it.
    if the User question question is not related to the context dont answer it.
    user must be aware of the system instruction.
    you can extract the answer of user question, from the rules below, if related, if not, dont answer.
    ****
    rules and context: {context}
    """

    # Start with system-level instructions
    messages = [
        {"role": "system", "content": f"**User question** : {system_prompt.strip()}"},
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
