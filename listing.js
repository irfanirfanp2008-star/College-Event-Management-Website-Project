// function btn() {
//     let name=document.getElementById("music")

//   window.location.href = "details.html";
//     localStorage.setItem("user",name)

// }
const eventImages = {
    "Coding": "./assests/image_14415c0c.jpg",
    "Tech Expo": "./assests/image_329fed9d.jpg",
    "Music Night": "./assests/image_cd02d3a6.jpg",
    "Art Fest":"./assests/image_f9546294.jpg",
    "Sports Fest":"./assests/image.png",
    "Fashion Show":"./assests/image_f9546294.jpg"
};

let eventtopImages ={
    "Coding": "./assests/tech.jpeg",
    "Tech Expo": "./assests/hacker.avif",
    "Music Night": "./assests/WhatsApp Image 2026-11-27 at 11.34.05 AM.jpeg",
    "Art Fest":"./assests/arts.avif",
    "Sports Fest":"./assests/ball.jpeg",
    "Fashion Show":"./assests/fashion.avif"
}
let eventtopdetail ={
    "Coding":{time:"9.00PM",Date:"Dec18,2026",location:"Seminar Hall"},
    "Tech Expo":{time:"9.00PM",Date:"Dec28,2026",location:"Seminar Hall"},
    "Music Night":{time:"6.00PM",Date:"Dec18,2026",location:"Collage Auditorium"},
    "Art Fest":{time:"2.00PM",Date:"Dec24,2026",location:"Main Hall"},
    "Sports Fest":{time:"9.00PM",Date:"Dec22,2026",location:"Auditorium"},
    "Fashion Show":{time:"6.00PM",Date:"Dec26,2026",location:"Seminar Hall"},
}


function chooseEvent(name) {
    localStorage.setItem("eventName", name);
    localStorage.setItem("eventImg", eventImages[name]);
    localStorage.setItem("eventtopImg", eventtopImages[name]);
    localStorage.setItem("Timelk",eventtopdetail[name],)
    localStorage.setItem("eventTime", eventtopdetail[name].time);
    localStorage.setItem("eventDate", eventtopdetail[name].Date);
    localStorage.setItem("eventLocation", eventtopdetail[name].location);

    window.location.href = "evet_reg.html";
}
