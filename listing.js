// function btn() {
//     let name=document.getElementById("music")

//   window.location.href = "details.html";
//     localStorage.setItem("user",name)

// }
const eventImages = {
    "Coding": "./assests/hacker.avif",
    "Robotics Workshop": "./assests/lap.jpeg",
    "Music": "./assests/image_cd02d3a6.jpg",
    "Art Fest":"./assests/arts.avif",
    "Sports Fest":"./assests/image.png",
    "Fashion Show":"./assests/fashion.avif"
};

function chooseEvent(name) {
    localStorage.setItem("eventName", name);
    localStorage.setItem("eventImg", eventImages[name]);

    window.location.href = "evet_reg.html";
}
