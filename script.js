// Update year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Handle contact form submit
function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  
  if(!name || !email || !msg){
    alert("Please fill out all fields.");
    return;
  }

  console.log({name, email, msg});
  alert("Thank you " + name + "! Your message has been recorded (demo form).");
  e.target.reset();
}

// Toggle Dark/Light theme
function toggleTheme() {
  document.body.classList.toggle("dark");  // يضيف/يشيل كلاس dark

  const btn = document.querySelector(".toggle-theme");
  if (document.body.classList.contains("dark")) {
    btn.textContent = "☀️";  // لو في Dark mode
  } else {
    btn.textContent = "🌙";  // لو في Light mode
  }
}
