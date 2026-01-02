 document.addEventListener('DOMContentLoaded', function() {
      const loginForm = document.getElementById('loginForm');
      const loginSection = document.getElementById('login');
      const homeSection = document.getElementById('home');
      const aboutSection = document.getElementById('about');
      const servicesSection = document.getElementById('services');
      const contactSection = document.getElementById('contact');

      let isLoggedIn = false;

      // Function to hide all sections except the specified one
      function hideAllSections() {
        homeSection.style.display = 'none';
        aboutSection.style.display = 'none';
        servicesSection.style.display = 'none';
        contactSection.style.display = 'none';
      }

      // Function to show the login section
      function showLoginSection() {
        loginSection.style.display = 'block';
      }

      // Function to show the home section and hide other sections
      function showHomeSection() {
        homeSection.style.display = 'block';
        aboutSection.style.display = 'none';
        servicesSection.style.display = 'none';
        contactSection.style.display = 'none';
        loginSection.style.display = 'none';
      }
       // Clear input fields
    function clearInputFields() {
      document.getElementById('username').value = '';
      document.getElementById('password').value = '';
    }
      // Add event listener to login form
      loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Perform login validation here
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // For demonstration purposes, assume login is successful if username and password are not empty
        if (username && password) {
          isLoggedIn = true;
          showHomeSection();
        } else {
          alert('Invalid username or password. Please try again.');
        }
      });

      // Add event listeners to navbar links
      document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function(event) {
          event.preventDefault();
          const targetId = this.getAttribute('href').substring(1);
          if (isLoggedIn) {
            hideAllSections();
            document.getElementById(targetId).style.display = 'block';
          } else {
            showLoginSection();
          }
        });
      });
    });
	  
	  function toggleMenu() {
      const nav = document.querySelector('nav ul');
      const menuToggle = document.querySelector('.menu-toggle');
      menuToggle.classList.toggle('open');
      nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
    }

    document.getElementById('loginForm').addEventListener('submit', function(event) {
      event.preventDefault(); // Prevent form submission
      // Your login form handling code goes here
    });


document.addEventListener("DOMContentLoaded", function() {
    const slides = document.querySelectorAll('.slider img');
    const sliderNav = document.querySelector('.slider-nav');

    slides.forEach((slide, index) => {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (index === 0) {
        dot.classList.add('active');
      }
      sliderNav.appendChild(dot);

      dot.addEventListener('click', () => {
        goToSlide(index);
      });
    });

    let currentSlide = 0;
    const slideInterval = setInterval(nextSlide, 3000);

    function nextSlide() {
      goToSlide(currentSlide + 1);
    }

    function goToSlide(n) {
      slides[currentSlide].style.display = 'none';
      sliderNav.querySelector('.active').classList.remove('active');
      currentSlide = (n + slides.length) % slides.length;
      slides[currentSlide].style.display = 'block';
      sliderNav.querySelectorAll('span')[currentSlide].classList.add('active');
    }
  });
	  