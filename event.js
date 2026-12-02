const eventImages = {
  "Coding": "./assests/hacker.avif",
  "Robotics Workshop": "https://example.com",
  "Music": "./assests/image_cd02d3a6.jpg"
};

let regEventImg = document.getElementById("regEventImg");

if (regEventImg) {
    regEventImg.src = localStorage.getItem("eventImg");
}

function btn() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let roll = document.getElementById("roll").value;
    let depart = document.getElementById("department").value;
    let phone = document.getElementById("phone").value;
    let img = document.getElementById("")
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
