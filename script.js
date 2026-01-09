let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () =>{
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
    
};





let navLinks = document.querySelectorAll('header nav a');

navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault(); 

        let targetId = this.getAttribute('href').replace('#', '').toLowerCase();
        let targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });

    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY >100);

     menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

 ScrollReveal({
         
         distance :'80px',
         duration : 2000,
         delay : 200
         });

         ScrollReveal().reveal('.home-content, .heading', { origin : 'top'});
         ScrollReveal().reveal('.home-img, .services-container, .portfolio-box,.contact form', { origin : 'bottom'});
         ScrollReveal().reveal('.home-content h1, .about-img', { origin : 'left'});
          ScrollReveal().reveal('.home-content p, .about-content', { origin : 'right'});


       const resumeBtns = document.querySelectorAll('.resume-btn');
const resumeDetails = document.querySelectorAll('.resume-detail');

resumeBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {

    resumeBtns.forEach(b => b.classList.remove('active'));
    resumeDetails.forEach(detail => detail.classList.remove('active'));

    btn.classList.add('active');
    resumeDetails[idx].classList.add('active');
  });
});


