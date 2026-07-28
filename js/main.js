const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const form = document.getElementById('lead-form') || document.getElementById('contact-page-form');
const formMessage = document.getElementById('form-message') || document.getElementById('page-form-message');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

if (form && formMessage) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const firstName = form.querySelector('#firstName, #fullName')?.value?.trim() || '';
    const lastName = form.querySelector('#lastName')?.value?.trim() || '';
    const phone = form.querySelector('#phone')?.value?.trim() || '';
    const project = form.querySelector('#project')?.value || 'Autre';

    if (!firstName || !phone) {
      formMessage.textContent = 'Merci de renseigner vos informations de contact.';
      return;
    }

    const subject = encodeURIComponent(`Nouveau projet AMAN KEY - ${project}`);
    const body = encodeURIComponent(`Nom: ${firstName}${lastName ? `\nPrénom: ${lastName}` : ''}\nTéléphone: ${phone}${project ? `\nProjet: ${project}` : ''}`);

    window.location.href = `mailto:Regrag2022@gmail.com?subject=${subject}&body=${body}`;
    formMessage.textContent = 'Votre demande a été préparée. Merci pour votre confiance.';
    form.reset();
  });
}

const yearNode = document.getElementById('year');
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}
