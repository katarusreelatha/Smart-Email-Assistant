
const API_URL = "http://127.0.0.1:5000";

// Analyze Email
async function analyzeEmail() {

    const emailText = document.getElementById("email").value;

    if (emailText.trim() === "") {
        alert("Please enter an email!");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/analyze`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: emailText
            })
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.error || "Analysis failed");
            return;
        }

        document.getElementById("category").innerText =
            "Category: " + result.category;

        document.getElementById("summary").innerText =
            "Summary: " + result.summary;

        document.getElementById("reply").innerText =
            result.reply;

        loadHistory();

    } catch (error) {
        alert("Backend connection failed!");
        console.error(error);
    }
}


// Load Email History
async function loadHistory() {

    try {
        const response = await fetch(`${API_URL}/history`);
        const emails = await response.json();

        const historyDiv = document.getElementById("history");

        if (emails.length === 0) {
            historyDiv.innerHTML = "No email history found.";
            return;
        }

        historyDiv.innerHTML = "";

        emails.forEach(email => {

            const item = document.createElement("div");
            item.className = "history-item";

            const heading = document.createElement("h3");
            heading.textContent = "Email #" + email.id;

            const category = document.createElement("p");
            category.textContent = "Category: " + email.category;

            const summary = document.createElement("p");
            summary.textContent = "Summary: " + email.summary;

            const reply = document.createElement("p");
            reply.textContent = "Reply: " + email.reply;

            item.appendChild(heading);
            item.appendChild(category);
            item.appendChild(summary);
            item.appendChild(reply);

            historyDiv.appendChild(item);
        });

    } catch (error) {
        console.error(error);
        document.getElementById("history").textContent =
            "Unable to load email history.";
    }
}
