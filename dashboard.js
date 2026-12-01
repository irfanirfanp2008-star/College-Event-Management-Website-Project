let events = [
    {
        id: 1,
        name: "Tech Fest",
        date: "2026-12-10",
        category: "Technical"
    }
    {
        id: 2,
        name: "Arts Fest",
        date: "2026-12-15",
        category: "Cultural"
    },
    {
        id: 3,
        name: "Sports Day",
        date: "2026-12-20",
        category: "Sports"
    }
];




function displayEvents() {



let output = "";

 for (let i = 0; i < events.length; i++) 

  output += `{
       
 <div>
 <h3>${events[i].name}</h3>
 <p>Date: ${events[i].date}</p>
<p>Category: ${events[i].category}</p>
 <button onclick="registerEvent(${events[i].id})">Register</button>
            </div>
}
