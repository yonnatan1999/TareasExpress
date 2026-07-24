document.addEventListener('DOMContentLoaded', function () {
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const navLinks = nav.querySelectorAll('.nav-link');
  const contactForm = document.getElementById('contactForm');
  const sections = document.querySelectorAll('section[id]');

  // Header scroll
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Hamburger menu
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
  });

  // Close menu on link click
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      nav.classList.remove('active');
    });
  });

  // Active nav link on scroll
  window.addEventListener('scroll', function () {
    var scrollY = window.pageYOffset;
    sections.forEach(function (section) {
      var sectionHeight = section.offsetHeight;
      var sectionTop = section.offsetTop - 100;
      var sectionId = section.getAttribute('id');
      var navLink = nav.querySelector('.nav-link[href="#' + sectionId + '"]');
      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  });

  // Form submission
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var nombre = document.getElementById('nombre').value.trim();
    var carrera = document.getElementById('carrera').value.trim();
    var tipo = document.getElementById('tipo').value;
    var descripcion = document.getElementById('descripcion').value.trim();
    var fecha = document.getElementById('fecha').value;

    if (!nombre || !carrera || !tipo || !descripcion || !fecha) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    var message = 'Hola, necesito ayuda con un trabajo académico.\n\n' +
      'Tipo de trabajo: ' + tipo + '\n' +
      'Materia/Carrera: ' + carrera + '\n' +
      'Fecha de entrega: ' + fecha + '\n' +
      'Detalles: ' + descripcion + '\n\n' +
      'Nombre: ' + nombre + '\n\n' +
      '¿Cuánto costaría?';

    var encodedMessage = encodeURIComponent(message);
    var whatsappUrl = 'https://wa.me/59173174612?text=' + encodedMessage;

    window.open(whatsappUrl, '_blank');
  });

  // Scroll animation (Intersection Observer)
  var observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  var animatedElements = document.querySelectorAll(
    '.service-card, .step-card, .project-card, .pricing-card, .testimonial-card, .contact-info-card'
  );

  animatedElements.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Set minimum date for date input
  var fechaInput = document.getElementById('fecha');
  if (fechaInput) {
    var today = new Date().toISOString().split('T')[0];
    fechaInput.setAttribute('min', today);
  }
});