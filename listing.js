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
    "Music Night": "./assests/music.jpeg",
    "Art Fest":"./assests/arts.avif",
    "Sports Fest":"./assests/ball.jpeg",
    "Fashion Show":"./assests/fashion.avif"
}


function chooseEvent(name) {
    localStorage.setItem("eventName", name);
    localStorage.setItem("eventImg", eventImages[name]);
    localStorage.setItem("eventtopImg", eventtopImages[name]);

    window.location.href = "evet_reg.html";
}
