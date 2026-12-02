let dimge = document.getElementById("musicimg");
if (dimge) {
  dimge.src = localStorage.getItem("eventtopImg");
}
let display = document.getElementById("displaying");
if (display) {
  display.textContent = localStorage.getItem("musicname");
}
