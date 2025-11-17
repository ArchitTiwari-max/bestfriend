const envelope = document.getElementById("envelope");
const floatingIcon = document.querySelector(".floating-icon");

function openLetter() {
  // play open animation
  envelope.classList.add("open");

  // after animation, go to the next page (current main index)
  setTimeout(() => {
    window.location.href = "index.html";
  }, 700);
}

envelope.addEventListener("click", openLetter);
floatingIcon.addEventListener("click", openLetter);
