// hamburger menu
document.getElementById('hamburger').addEventListener('click',function(){

    let nav_menu = document.querySelector('.nav-links');
    nav_menu.classList.toggle('show');

});

// add keyboard-focused class to links when navigated using Tab
const links = document.querySelectorAll('nav ul li a');

// function to handle adding/removing focus class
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

// element selection
let first_name = document.getElementById("first_name");
let last_name = document.getElementById("last_name");
let Pet_name= document.getElementById("Pet_name");
let email = document.getElementById("email");
let form = document.getElementById("form");
let first_name_error = document.getElementById("first_name_error");
let last_name_error = document.getElementById("last_name_error");
let Pet_name_error = document.getElementById("Pet_name_error");
let email_error = document.getElementById("email_error");
let success=document.getElementById("success")
let failed=document.getElementById("failed")


// form submission & validation
form.addEventListener('submit', (e) => {
    e.preventDefault();
    let email_check = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/; 

    if (first_name.value === "" || first_name.value == null) {
        e.preventDefault();
        first_name_error.innerHTML = "Please enter your first name";
    } 
    else {
        first_name_error.innerHTML = "";
    }

    if (last_name.value === "" || last_name.value == null) {
        e.preventDefault();
        last_name_error.innerHTML = "Please enter your last name";
    } 
    else {
        last_name_error.innerHTML = "";
    }
    if (Pet_name.value === "" || Pet_name.value == null) {
        e.preventDefault();
        Pet_name_error.innerHTML = "Please enter your Pet's name";
    } 
    else {
        Pet_name_error.innerHTML = "";
    }

    if (!email.value.match(email_check)) {
        e.preventDefault();
        email_error.innerHTML = "Please enter a valid email address";
    } 
    else {
        email_error.innerHTML = "";
    }
    if (first_name.value === "" || last_name.value === "" || !email.value.match(email_check)) {
        e.preventDefault(); 
        failed.innerHTML = "";

    } else {
    success.innerHTML="Thank you for subscribing us！"
    success.style.padding = "20px 20px 20px" ; 
    }  
}
);
