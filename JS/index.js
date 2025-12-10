AOS.init();

document.addEventListener('DOMContentLoaded', () => {
  let faqItems = document.querySelectorAll(".faq-item")
  faqItems.forEach(item => {
    const questions = item.querySelector(".faq-question");
    questions.addEventListener('click', () => {
      item.classList.toggle('active')
    })
  })
})

function myButton() {
  let tutorsBtn = document.getElementById('for-tutors');
  let studentsBtn = document.getElementById('for-students');
  let forTutorsContent = document.getElementById('for-tutors-content');
  var tutorsContent = document.getElementById('for-tutors-section');

  tutorsBtn.addEventListener('click', function () {
    tutorsBtn.style.backgroundColor = 'white';
    studentsBtn.style.backgroundColor = 'transparent';
    forTutorsContent.innerHTML = tutorsContent;
    console.log(tutorsContent)
  });

studentsBtn.addEventListener('click', () => {
  tutorsBtn.style.backgroundColor = 'transparent';
  studentsBtn.style.backgroundColor = 'white';
  forTutorsContent.style.display = "block";
  // TutorsContent.innerHTML = forTutorsContent;
})
}
myButton();

function getStartedBtn() {
  const getStartedBtn = document.getElementById('get-started-btn')
  const getStartedBtnIcon = document.querySelector('.arrowspan');
  getStartedBtn.addEventListener('mouseenter', function() {
    getStartedBtnIcon.classList.add('active')
  })
  getStartedBtn.addEventListener('mouseleave', function() {
    getStartedBtnIcon.classList.remove('active')
  })
}
getStartedBtn();
// AOS.init();