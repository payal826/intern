function login() {
  const username = document.getElementById("username").value.trim();
  if (!username) {
    alert("Please enter your name");
    return;
  }

  fetch('http://localhost:5000/api/intern')
    .then(res => res.json())
    .then(data => {
      // Hide login, show dashboard
      document.getElementById("login-page").classList.add("hidden");
      document.getElementById("dashboard").classList.remove("hidden");

      // Display intern data
      document.getElementById("intern-name").textContent = data.name;
      document.getElementById("referral-code").textContent = data.referralCode;

      // Animate donation counter
      animateCounter("donation-amount", 0, data.totalDonations, 1500);
    })
    .catch(err => console.error("Error fetching data", err));
}

function animateCounter(id, start, end, duration) {
  let obj = document.getElementById(id);
  let range = end - start;
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    let progress = timestamp - startTime;
    let current = Math.min(Math.floor((progress / duration) * range + start), end);
    obj.textContent = current.toLocaleString();
    if (current < end) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}
