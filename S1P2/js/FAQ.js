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

// selecting questions
let faq_question = document.querySelectorAll('.faq-questions');

faq_question.forEach(question =>{
    question.addEventListener('click', () => {

        console.log('button is clicked!');

        let answer = question.nextElementSibling;

        if(answer.style.display === 'block'){
            answer.style.display = 'none';

        }else{
            answer.style.display = 'block';
        }
    });
});

// selecting all the questions
let faq_questions = document.querySelectorAll('.faq-question');

faq_questions.forEach(question =>{
    question.addEventListener('click', () =>{

        console.log('button is interactive');

        let answer = question.nextElementSibling;

        if(answer.style.display === 'block'){
            answer.style.display = 'none';
        }else{
            answer.style.display = 'block';
        }
    });
});
