const form = document.getElementById("regForm");
const error = document.getElementById("error");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  if (name.length < 3) {
    error.textContent = "Name must be at least 3 characters";
    return;
  }

  if (!email.includes("@")) {
    error.textContent = "Invalid email address";
    return;
  }

  if (password.length < 6) {
    error.textContent = "Password must be at least 6 characters";
    return;
  }

  if (password !== confirm) {
    error.textContent = "Passwords do not match";
    return;
  }

  error.textContent = "";
  alert("Registration successful");
});
