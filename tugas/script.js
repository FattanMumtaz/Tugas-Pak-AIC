// Smooth Scrolling for anchor links
document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('a[href^="#"]');
  
    links.forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
  
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
  
        window.scrollTo({
          top: targetElement.offsetTop - 50,  // Adjust for header height (50px)
          behavior: 'smooth',
        });
      });
    });
  });
  // Resize events to handle specific changes based on screen width
window.addEventListener('resize', function () {
    const windowWidth = window.innerWidth;
    
    if (windowWidth <= 768) { // Mobile
      // Example: Change some styles for mobile devices
      document.body.classList.add('mobile-view');
    } else {
      document.body.classList.remove('mobile-view');
    }
  });
  
  // Smooth Scroll untuk navigasi antar section
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      // Scroll dengan efek halus ke target yang dituju
      document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
      });
  });
});

// Fade-in Effect pada elemen saat memasuki viewport
const fadeInElements = document.querySelectorAll('.fade-in');

const isInViewport = (el) => {
  const rect = el.getBoundingClientRect();
  return rect.top <= window.innerHeight && rect.bottom >= 0;
};

const handleScroll = () => {
  fadeInElements.forEach(el => {
      if (isInViewport(el)) {
          el.classList.add('visible');
      }
  });
};

window.addEventListener('scroll', handleScroll);
handleScroll();  // Memanggil untuk cek di awal

// Scroll to Top Button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.classList.add('scroll-to-top');
document.body.appendChild(scrollToTopBtn);

scrollToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Menampilkan scroll-to-top button hanya jika scroll lebih dari 200px
window.addEventListener('scroll', () => {
  if (document.documentElement.scrollTop > 200) {
      scrollToTopBtn.style.display = 'block';
  } else {
      scrollToTopBtn.style.display = 'none';
  }
});

// Menu Sticky
const header = document.querySelector('header');
const sticky = header.offsetTop;

const stickyMenu = () => {
  if (window.pageYOffset > sticky) {
      header.classList.add('sticky');
  } else {
      header.classList.remove('sticky');
  }
};

window.addEventListener('scroll', stickyMenu);
