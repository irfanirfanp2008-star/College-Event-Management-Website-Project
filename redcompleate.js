let displayname = document.getElementById("displayname");
if (displayname) {
  displayname.textContent += localStorage.getItem("username");
}
let displayphone = document.getElementById("displayphone");
if (displayphone) {
  displayphone.textContent += localStorage.getItem("userPhone") || "";
}