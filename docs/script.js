const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealElements = document.querySelectorAll(
  '.section:not(.hero) .section-heading, .about-grid > *, .timeline-item, .skills-grid > *, .education-grid > *, .two-col-layout > *, .contact-layout > *'
);

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, {
    rootMargin: '0px 0px -15% 0px',
    threshold: 0.12,
  });

  revealElements.forEach((element) => {
    element.classList.add('reveal-on-scroll');
    revealObserver.observe(element);
  });
}

const enquiryForm = document.querySelector('.enquiry-form');

if (enquiryForm) {
  const formStatus = enquiryForm.querySelector('.form-status');
  const submitButton = enquiryForm.querySelector('button[type="submit"]');

  enquiryForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!formStatus || !submitButton) {
      console.error('Enquiry form is missing its status message or submit button.');
      return;
    }

    formStatus.textContent = 'Sending your enquiry...';
    formStatus.classList.remove('is-success', 'is-error');
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';

    try {
      const response = await fetch(enquiryForm.action, {
        method: 'POST',
        body: new FormData(enquiryForm),
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Form submission failed with status ${response.status}.`);
      }

      enquiryForm.reset();
      formStatus.textContent = 'Thanks! Your enquiry has been sent.';
      formStatus.classList.add('is-success');
    } catch (error) {
      console.error('Unable to send enquiry:', error);
      formStatus.textContent = 'Sorry, your enquiry could not be sent. Please try again or email me directly.';
      formStatus.classList.add('is-error');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Send Enquiry';
    }
  });
}
