
let display= document.getElementById("display")
if(display){
display.textContent = localStorage.getItem("user");
}