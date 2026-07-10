const prompts = {
    1: "Count your blessings! Write 10 things you're grateful for.",
    2: "Be grateful for yesterday’s moments. Reflect on something good.",
    3: "Focus on your health today. Appreciate your body and well-being.",
    4: "Show gratitude for financial prosperity, no matter how small.",
    5: "Think about the best moments in your relationships and be thankful.",
    6: "Express gratitude for the work you do, study, or career.",
    7: "Feel thankful for the magical moments that made you happy.",
    // Add prompts for all 28 days
};

function loadPrompt() {
    let day = document.getElementById("daySelect").value;
    document.getElementById("dayPrompt").innerText = prompts[day] || "Stay grateful!";
}

function saveEntry() {
    let day = document.getElementById("daySelect").value;
    let gratitudeText = document.getElementById("gratitudeText").value;

    fetch("http://localhost:5000/add-entry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: 1, day_number: day, gratitude_text: gratitudeText })
    }).then(() => loadEntries(day));
}

function loadEntries(day) {
    fetch(`http://localhost:5000/entries/1/${day}`)
        .then(res => res.json())
        .then(data => {
            document.getElementById("journalEntries").innerHTML = data
                .map(entry => `<p><strong>Day ${entry.day_number}</strong>: ${entry.gratitude_text}</p>`)
                .join("");
        });
}

document.addEventListener("DOMContentLoaded", loadPrompt);
