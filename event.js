let dimg =document.getElementById("topimg")
if (dimg) {
    dimg.src = localStorage.getItem("eventtopImg");
}
let regEventImg = document.getElementById("regEventImg");

if (regEventImg) {
    regEventImg.src = localStorage.getItem("eventImg");
}
const bookedEvent = localStorage.getItem("eventName");

if (bookedEvent) {
  document.getElementById("displayevent").innerText = bookedEvent+"2k26";
}
let eventTime = localStorage.getItem("eventTime");
let eventDate = localStorage.getItem("eventDate");
let eventLocation = localStorage.getItem("eventLocation");

if (eventTime) {
    document.getElementById("time").innerText = eventTime;
}
if (eventDate) {
    document.getElementById("date").innerText = eventDate;
}
if (eventLocation) {
    document.getElementById("location").innerHTML = eventLocation
}



function btn() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let roll = document.getElementById("roll").value;
    let depart = document.getElementById("department").value;
    let phone = document.getElementById("phone").value;
    if (name===""){
      alert("Enter your name!")
      return
    }if(email===""){
      alert("Enter valid email!! ")
      return
    }if(roll==""||roll<=0){
      alert("Enter valid Roll Number!! ")
      return
    }if(depart==="Select your department"){
      alert("Select your department!! ")
      return
    }if(phone<=0||phone.length !==  10){
      alert("Enter valid phone Number!! ")
      return
    }

    localStorage.setItem("username", name);
    localStorage.setItem("useremail", email);
    localStorage.setItem("userroll", roll);
    localStorage.setItem("userdepart", depart);
    localStorage.setItem("userPhone", phone);

    window.location.href = "regcompleate.html";
}
