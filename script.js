const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Buka menu' : 'Tutup menu');
    navLinks.classList.toggle('is-open', !isOpen);
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Buka menu');
      navLinks.classList.remove('is-open');
    }
  });
}

const quizOptions = document.querySelectorAll('.quiz-option');
const quizFeedback = document.querySelector('#quiz-feedback');

quizOptions.forEach((option) => {
  option.addEventListener('click', () => {
    const isCorrect = option.dataset.answer === 'correct';

    quizOptions.forEach((answer) => {
      answer.disabled = true;
      if (answer.dataset.answer === 'correct') {
        answer.classList.add('is-correct');
      }
    });

    if (!isCorrect) {
      option.classList.add('is-wrong');
    }

    if (quizFeedback) {
      quizFeedback.textContent = isCorrect
        ? 'Betul! Primary key membantu membedakan setiap record.'
        : 'Belum tepat. Lihat lagi fungsi primary key pada tabel di atas.';
      quizFeedback.classList.toggle('feedback-wrong', !isCorrect);
    }
  });
});

const copyButton = document.querySelector('#copy-query');
const queryText = "SELECT nama, kelas\nFROM siswa\nWHERE kelas = '10-A';";

if (copyButton) {
  copyButton.addEventListener('click', async () => {
    const originalLabel = 'Salin';

    try {
      await navigator.clipboard.writeText(queryText);
      copyButton.innerHTML = 'Tersalin <span aria-hidden="true">✓</span>';
    } catch (error) {
      copyButton.textContent = 'Gagal menyalin';
      console.error('Tidak dapat menyalin query SQL ke clipboard:', error);
    }

    window.setTimeout(() => {
      copyButton.innerHTML = `${originalLabel} <span aria-hidden="true">▢</span>`;
    }, 1800);
  });
}
