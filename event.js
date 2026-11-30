function btn() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let email = document.getElementById("email").value;
  let depart = document.getElementById("departmen").value;

  localStorage.setItem("username", name);
  localStorage.setItem("userPhone", phone);
  localStorage.setItem("useremail", email);

  window.location.href = "regcompleate.html";
}