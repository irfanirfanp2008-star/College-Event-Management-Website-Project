

let displayname = document.getElementById("displayname");
if (displayname) {
    displayname.textContent = "Name : " + localStorage.getItem("username");
}

let displayphone = document.getElementById("displayphone");
if (displayphone) {
    displayphone.textContent = "Phone : " + localStorage.getItem("userPhone");
}

let displayemail = document.getElementById("displayemail");
if (displayemail) {
    displayemail.textContent = "Email : " + localStorage.getItem("useremail");
}

let displayroll = document.getElementById("displayroll");
if (displayroll) {
    displayroll.textContent = "Roll : " + localStorage.getItem("userroll");
}

let displaydipartment = document.getElementById("displaydipartment");
if (displaydipartment) {
    displaydipartment.textContent = "Department : " + localStorage.getItem("userdepart");
}
const bookedEvent = localStorage.getItem("eventName");
const eventImg = localStorage.getItem("eventImg");

if (bookedEvent) {
  document.getElementById("displayevent").innerText = "Booked for : " + bookedEvent;
}

if (eventImg) {
  document.getElementById("displayimg").src = eventImg;
}






