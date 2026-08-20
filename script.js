function getJoinedEvents() {
    try {
        return JSON.parse(localStorage.getItem("joinedEvents")) || [];
    } catch {
        return [];
    }
}




function saveJoinedEvents(events) {
    localStorage.setItem("joinedEvents", JSON.stringify(events));
}




function getUsers() {
    try {
        return JSON.parse(localStorage.getItem("clubUsers")) || [];
    } catch {
        return [];
    }
}




function joinEvent(eventName) {
    if (localStorage.getItem("loginStatus") !== "true") {
        localStorage.setItem("pendingEvent", eventName);
        alert("Please login before joining an event.");
        window.location.href = "login.html";
        return;
    }

    const joinedEvents = getJoinedEvents();

    if (joinedEvents.includes(eventName)) {
        alert("You have already joined " + eventName + ".");
        return;
    }

    joinedEvents.push(eventName);
    saveJoinedEvents(joinedEvents);
    alert("Successfully joined " + eventName + "!");
}

function showSignup() {
    const form = document.getElementById("signup-form");
    if (!form) return;

    const isHidden = form.style.display === "none" || !form.style.display;
    form.style.display = isHidden ? "block" : "none";

    if (isHidden) {
        document.getElementById("signup-username")?.focus();
    }
}




function signup() {
    const username = document.getElementById("signup-username").value.trim();
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("signup-confirm-password").value;
    const message = document.getElementById("signup-message");

    message.textContent = "";

    if (!username || !password || !confirmPassword) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    const users = getUsers();

    if (users.some(user => user.username === username)) {
        message.textContent = "Username already exists.";
        return;
    }

    users.push({ username, password });
    localStorage.setItem("clubUsers", JSON.stringify(users));

    document.getElementById("username").value = username;
    document.getElementById("password").value = "";
    document.getElementById("signup-password").value = "";
    document.getElementById("signup-confirm-password").value = "";

    message.textContent = "Account created successfully. You can now sign in.";
}





function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    const user = getUsers().find(
        account => account.username === username && account.password === password
    );

    if (!user) {
        message.textContent = "Invalid username or password.";
        return;
    }

    localStorage.setItem("currentUser", username);
    localStorage.setItem("loginStatus", "true");

    const pendingEvent = localStorage.getItem("pendingEvent");

    if (pendingEvent) {
        const joinedEvents = getJoinedEvents();

        if (!joinedEvents.includes(pendingEvent)) {
            joinedEvents.push(pendingEvent);
            saveJoinedEvents(joinedEvents);
        }

        localStorage.removeItem("pendingEvent");
        alert("Successfully joined " + pendingEvent + "!");
    }

    window.location.href = "event.html";
}





function loadProfile() {
    if (localStorage.getItem("loginStatus") !== "true") {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    const username = localStorage.getItem("currentUser") || "Member";
    const profileUsername = document.getElementById("profileUsername");
    const eventList = document.getElementById("joinedEvents");

    if (!profileUsername || !eventList) return;

    profileUsername.textContent = "Welcome, " + username;

    const joinedEvents = getJoinedEvents();

    if (joinedEvents.length === 0) {
        eventList.innerHTML = `
            <div class="no-events">
                <p>You have not joined any events yet.</p>
                <button type="button" class="secondary-button" onclick="window.location.href='event.html'">
                    Browse Events
                </button>
            </div>
        `;
        return;
    }

    eventList.innerHTML = joinedEvents.map((eventName, index) => `
        <div class="joined-event-item">
            <div class="event-number">${index + 1}</div>
            <div class="joined-event-info">
                <h3>${eventName}</h3>
                <p>Registration confirmed</p>
            </div>
            <span class="joined-badge">JOINED</span>
        </div>
    `).join("");
}




function logout() {
    localStorage.removeItem("loginStatus");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("pendingEvent");
    window.location.href = "login.html";
}
