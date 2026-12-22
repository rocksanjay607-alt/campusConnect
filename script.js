const events = [
    {
        name: "Web Development Workshop",
        category: "Coding",
        location: "Chennai",
        budget: "Free",
        date: "25 December 2026",
        deadline: "22 December 2026"
    },
    {
        name: "AI Hackathon",
        category: "AI",
        location: "Coimbatore",
        budget: "₹200",
        date: "28 December 2026",
        deadline: "25 December 2026"
    },
    {
        name: "Paper Presentation",
        category: "Paper Presentation",
        location: "Madurai",
        budget: "₹100",
        date: "30 December 2026",
        deadline: "27 December 2026"
    },
    {
        name: "Dance Competition",
        category: "Cultural",
        location: "Trichy",
        budget: "Free",
        date: "2 January 2027",
        deadline: "30 December 2026"
    }
];

// DISPLAY EVENTS

function displayEvents(list) {

    const eventList = document.getElementById("eventList");

    if (!eventList) return;

    if (list.length === 0) {
        eventList.innerHTML = "<p>No events found!</p>";
        return;
    }

    eventList.innerHTML = list.map(event => {

        const index = events.indexOf(event);

        return `
            <div class="event-card">

                <h3>${event.name}</h3>

                <p>Category: ${event.category}</p>
                <p>📍 Location: ${event.location}</p>
                <p>💰 Budget: ${event.budget}</p>
                <p>📅 Date: ${event.date}</p>
                <p>⏰ Deadline: ${event.deadline}</p>

                <button type="button"
                    onclick="registerEvent(${index})">
                    Register Now
                </button>

            </div>
        `;

    }).join("");
}


// SEARCH AND FILTER

function searchEvents() {

    const search = document.getElementById("searchInput").value.trim().toLowerCase();

    const category = document.getElementById("categoryFilter").value;
    const budget = document.getElementById("budgetFilter").value;
    const location = document.getElementById("locationFilter").value;

    const filtered = events.filter(event => {

        const matchesSearch =
            event.name.toLowerCase().includes(search) ||
            event.category.toLowerCase().includes(search) ||
            event.location.toLowerCase().includes(search);

        return matchesSearch &&
            (category === "" || event.category === category) &&
            (budget === "" || event.budget === budget) &&
            (location === "" || event.location === location);
    });

    displayEvents(filtered);
}


// REGISTER NOW BUTTON

function registerEvent(index) {

    const selectedEvent = events[index];

    if (!selectedEvent) return;

    document.getElementById("selectedEvent").value =
        selectedEvent.name;

    document.getElementById("registrationForm").scrollIntoView({
        behavior: "smooth"
    });
}


// STUDENT REGISTRATION

const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const message = document.getElementById("registrationMessage");

    const registrationData = {
        name: document.getElementById("studentName").value.trim(),
        college: document.getElementById("collegeName").value.trim(),
        email: document.getElementById("studentEmail").value.trim(),
        event_name: document.getElementById("selectedEvent").value
    };

    if (!registrationData.name ||
        !registrationData.college ||
        !registrationData.email ||
        !registrationData.event_name) {

        message.textContent = "Please fill all fields!";
        return;
    }

    message.textContent = "Submitting registration...";

    try {

        const response = await fetch("/api/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(registrationData)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Registration failed");
        }

        message.textContent =
            "Registration successful! 🎉 " + result.message;

        studentForm.reset();

    } catch (error) {

        message.textContent =
            "Registration failed: " + error.message;

    }

});


// SHOW ALL EVENTS

displayEvents(events);