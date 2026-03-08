const form = document.getElementById("userForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;

  localStorage.setItem("username", name);
  localStorage.setItem("userage", age);

  displayUserInfo();
});

function calculateAgeInMonths(age) {
  return age * 12;
}

function displayUserInfo() {
  let name = localStorage.getItem("username");
  let age = localStorage.getItem("userage");

  if (!name || !age) {
    return;
  }

  document.getElementById("greeting").innerHTML =
    `Hello ${name}! Welcome back 👋`;

  let months = calculateAgeInMonths(age);

  document.getElementById("ageMonths").innerHTML =
    `You are  ${months} months old.`;

  let message;

  if (age >= 18) {
    message = "✅ You can access adult content.";
  } else {
    message = "❌ You are too young for adult content.";
  }

  document.getElementById("adultMessage").innerHTML = message;
  const quoteSection = document.getElementById("quotes");

  quoteSection.innerHTML = "";
  let quotes = [
    "✨Believe in yourself and keep moving forward.",
    " 🚀Dream big and work hard.",
    " 🎯Success comes from consistency.",
    "⭐ Stay positive and keep learning.",
    " 🌱Your future starts today.",
  ];

  for (let i = 0; i < quotes.length; i++) {
    quoteSection.innerHTML += `<p> ${quotes[i]}</p>`;
  }
}

displayUserInfo();
