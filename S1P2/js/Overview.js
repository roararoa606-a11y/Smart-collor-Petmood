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
