let events = [
    { id: 1, name: "Tech Fest", date: "10-12-2026", category: "Technical" },
    { id: 2, name: "Arts Fest", date: "12-12-2026", category: "Cultural" },
    { id: 3, name: "Sports Day", date: "15-12-2026", category: "Sports" }
];


function displayEvents() {

    let output = "";

    for (let i = 0; i < events.length; i++) {

        output += `
            <div>
                <h3>${events[i].name}</h3>
                <p>Date: ${events[i].date}</p>
                <p>Category: ${events[i].category}</p>
                <button onclick="registerEvent(${events[i].id})">Register</button>
            </div>
        `;
    }

    document.getElementById("eventlist").innerHTML = output;
}


function addEvent() {

    let name = document.getElementById("eventName").value;

    if (name == "") {
        alert("Please enter event name");
    }
    else {
        events.push({
            id: events.length + 1,
            name: name,
            date: "20-12-2026",
            category: "General"
        });

        document.getElementById("eventName").value = "";

        displayEvents();
    }
}


function registerEvent(id) {

    alert("Successfully Registered! Event ID: " + id);

}

displayEvents();