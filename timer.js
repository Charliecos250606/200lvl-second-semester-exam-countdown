const targetDate = new Date("2025-09-15T09:00:00+01:00").getTime();
const countdown = setInterval(() => {
  const now = new Date().getTime();
  const timeLeft = targetDate - now;

  if (timeLeft < 0) {
    clearInterval(countdown);
    document.querySelector(".countdown").innerHTML = "Exam Started!";
    return;
  }

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = String(days).padStart(2, "0");
  document.getElementById("hours").innerText = String(hours).padStart(2, "0");
  document.getElementById("minutes").innerText = String(minutes).padStart(
    2,
    "0"
  );
  document.getElementById("seconds").innerText = String(seconds).padStart(
    2,
    "0"
  );
}, 1000);

//Dark Mode
document.getElementById("dark").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

//Share
document.getElementById("share").addEventListener("click", () => {
  if (navigator.share) {
    navigator
      .share({
        title: "Examination 2025",
        text: "Checkout the countdown to 200 lvl Second Semester Exam 2025!",
        url: window.location.href,
      })
      .catch(console.error);
  } else {
    alert(
      "Sharing not supported on this browser. Copy the URL: " +
        window.location.href
    );
  }
});

