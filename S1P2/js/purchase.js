// Hamburger menu 
document.getElementById('hamburger').addEventListener('click', function() {
  let nav_menu = document.querySelector('.nav-links');
  nav_menu.classList.toggle('show');
});

// Add keyboard-focused class to links when navigated using Tab
const links = document.querySelectorAll('nav ul li a');

// Function to handle adding/removing focus class
links.forEach(link => {
  link.addEventListener('keydown', event => {
    if (event.key === 'Tab') {
      link.classList.add('keyboard-focused');
    }
  });

  link.addEventListener('blur', () => {
    link.classList.remove('keyboard-focused');
  });
});

// Pop-up ad functionality
document.addEventListener("DOMContentLoaded", () => {
  console.log(123);
  
  // Selecting close icon & popup modal
  let popup = document.getElementById("pop-up");
  let closeButton = document.querySelector(".close_button");

  // Modal will show up after 3 seconds
  setTimeout(() => {
    popup.style.display = "flex";
  }, 2000);

  // Close button interactivity
  closeButton.addEventListener("click", () => {
    popup.style.display = "none";
  });

  // Accessibility of modal: allow users to click outside the modal to close the ad
  window.addEventListener("click", (event) => {
    if (event.target === popup) {
      popup.style.display = "none";
    }
  });
});

// Selecting images and buttons
let image = document.querySelector("#collar-pic-blue img"); 
let changeButton = document.getElementById("shopping-button-red");
let changeButton2 = document.getElementById("shopping-button-blue");

// Change image based on button clicks
changeButton.addEventListener("click", () => {
  image.src = "illustrations/red collar.png"; // Change to red collar
});

changeButton2.addEventListener("click", () => {
  image.src = "illustrations/collar.png"; // Change to blue collar
});

// Button clicking effects for size and color options
document.addEventListener("DOMContentLoaded", () => {
  // Size button clicking effect
  const sizeButtons = document.querySelectorAll(".shopping-button");
  sizeButtons.forEach(button => {
    button.addEventListener("click", () => {
      sizeButtons.forEach(btn => btn.classList.remove("selected"));
      button.classList.add("selected");
    });
  });

  // Color button clicking effect
  const colorButtons = document.querySelectorAll(".shopping-button2");
  colorButtons.forEach(button => {
    button.addEventListener("click", () => {
      colorButtons.forEach(btn => btn.classList.remove("selected"));
      button.classList.add("selected");
    });
  });
});