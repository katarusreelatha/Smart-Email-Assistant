
def analyze_email(email_text):

    text = email_text.lower()

    # Agent 1: Email Category Agent
    if any(word in text for word in ["job", "interview", "career", "hiring", "resume"]):
        category = "Job / Career"

    elif any(word in text for word in ["exam", "assignment", "college", "class", "student"]):
        category = "Education"

    elif any(word in text for word in ["payment", "bank", "money", "invoice", "salary"]):
        category = "Finance"

    elif any(word in text for word in ["urgent", "important", "immediately", "deadline"]):
        category = "Important"

    elif any(word in text for word in ["offer", "discount", "sale", "promotion"]):
        category = "Promotions"

    else:
        category = "General"

    # Agent 2: Email Summary Agent
    summary = "This email is related to " + category.lower() + "."

    # Agent 3: Reply Suggestion Agent
    reply = "Thank you for your email. I have received your message."

    if category == "Job / Career":
        reply = "Thank you for the opportunity. I am interested and will attend as scheduled."

    elif category == "Education":
        reply = "Thank you for the information. I will complete the required work."

    elif category == "Finance":
        reply = "Thank you for the update. I will check the details."

    # Return agent results
    return {
        "category": category,
        "summary": summary,
        "reply": reply
    }
