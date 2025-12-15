/*===== MENU SHOW =====*/
const showMenu = (toggleId, navId) => {
  const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId);

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('show');
    });
  }
};
showMenu('nav-toggle', 'nav-menu');

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link');

function linkAction() {
  const navMenu = document.getElementById('nav-menu');
  // When we click on each nav__link, we remove the show-menu class
  navMenu.classList.remove('show');
}
navLink.forEach((n) => n.addEventListener('click', linkAction));

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
  const scrollDown = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 58,
      sectionId = current.getAttribute('id'),
      sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

    if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
      sectionsClass.classList.add('active-link');
    } else {
      sectionsClass.classList.remove('active-link');
    }
  });
};
window.addEventListener('scroll', scrollActive);

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
  origin: 'top',
  distance: '60px',
  duration: 2000,
  delay: 200,
  //     reset: true
});

sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text', {});
sr.reveal('.home__img, .about__subtitle, .about__text, .skills__img', { delay: 400 });
sr.reveal('.home__social-icon', { interval: 200 });
sr.reveal('.skills__data, .work__img, .contact__input', { interval: 200 });

const form = document.getElementById('contact-form');
const submitButton = document.getElementById('submit-button');
const responseMessage = document.getElementById('response-message');
const appScriptUrl = 'https://script.google.com/macros/s/AKfycbxRiKOG0tOLhRh59HnTuoWcpRl6Cj09qYZoTnUrIfxYD1s17HHPSEz2nzE40hMZSa94/exec'; // GANTI INI!

form.addEventListener('submit', function (e) {
  e.preventDefault(); // Mencegah formulir submit secara normal

  submitButton.value = 'Mengirim...';
  submitButton.disabled = true; // Nonaktifkan tombol saat proses berlangsung
  responseMessage.textContent = ''; // Kosongkan pesan sebelumnya

  // Mengambil data formulir
  const formData = new FormData(form);

  // Mengirim data menggunakan Fetch API (AJAX modern)
  fetch(appScriptUrl, {
    method: 'POST',
    body: formData,
  })
    .then((response) => {
      // Kita tidak perlu memproses response dari Apps Script (karena sudah kita set text/plain),
      // cukup cek apakah proses berhasil
      if (response.ok) {
        // Tampilkan Pesan Sukses
        responseMessage.textContent = '✅ Terima kasih, pesan Anda sudah di terima!';
        responseMessage.style.color = 'green';
        form.reset(); // Mengosongkan semua input form
      } else {
        // Tampilkan Pesan Error
        responseMessage.textContent = '❌ Terjadi kesalahan saat mengirim data. Silakan coba lagi.';
        responseMessage.style.color = 'red';
      }
    })
    .catch((error) => {
      console.error('Error:', error);
      responseMessage.textContent = '❌ Koneksi gagal. Periksa koneksi internet Anda.';
      responseMessage.style.color = 'red';
    })
    .finally(() => {
      submitButton.value = 'Kirim';
      submitButton.disabled = false; // Aktifkan kembali tombol
    });
});
