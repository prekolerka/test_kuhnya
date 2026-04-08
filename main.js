const sliderTrack = document.getElementById('sliderTrack');
const slides = Array.from(document.querySelectorAll('.slider__slide'));
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('sliderDots');
const sliderViewport = document.getElementById('sliderViewport');

let currentIndex = 0;
let slidesPerView = window.innerWidth <= 768 ? 1 : 3;
let maxIndex = slides.length - slidesPerView;

function createDots() {
  dotsContainer.innerHTML = '';

  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'slider__dot';
    dot.setAttribute('aria-label', `Перейти к слайду ${index + 1}`);

    dot.addEventListener('click', () => {
      currentIndex = Math.min(index, maxIndex);
      updateSlider();
    });

    dotsContainer.appendChild(dot);
  });
}

function updateSlider() {
  slidesPerView = window.innerWidth <= 768 ? 1 : 3;
  maxIndex = slides.length - slidesPerView;

  if (currentIndex > maxIndex) {
    currentIndex = maxIndex;
  }

  const translatePercent = (100 / slidesPerView) * currentIndex;
  sliderTrack.style.transform = `translateX(-${translatePercent}%)`;

  const dots = document.querySelectorAll('.slider__dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('is-active', index === currentIndex);
  });

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === maxIndex;
}

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    updateSlider();
  }
});

nextBtn.addEventListener('click', () => {
  if (currentIndex < maxIndex) {
    currentIndex += 1;
    updateSlider();
  }
});

window.addEventListener('resize', updateSlider);

let startX = 0;
let endX = 0;

sliderViewport.addEventListener('touchstart', (event) => {
  startX = event.changedTouches[0].clientX;
});

sliderViewport.addEventListener('touchend', (event) => {
  endX = event.changedTouches[0].clientX;
  const diff = startX - endX;

  if (Math.abs(diff) > 40) {
    if (diff > 0 && currentIndex < maxIndex) {
      currentIndex += 1;
    } else if (diff < 0 && currentIndex > 0) {
      currentIndex -= 1;
    }

    updateSlider();
  }
});

createDots();
updateSlider();

/* accordion */
const faqButtons = document.querySelectorAll('.faq__question');

faqButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq__item');
    const icon = button.querySelector('.faq__icon');
    const expanded = button.getAttribute('aria-expanded') === 'true';

    item.classList.toggle('is-open', !expanded);
    button.setAttribute('aria-expanded', String(!expanded));
    icon.textContent = expanded ? '+' : '-';
  });
});

/* form + modal */
const form = document.getElementById('bookingForm');
const modal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalOverlay = document.getElementById('modalOverlay');

const fields = {
  firstName: {
    input: document.getElementById('firstName'),
    error: document.getElementById('firstNameError'),
    validate: (value) => value.trim().length >= 2,
    message: 'Введите имя.'
  },
  lastName: {
    input: document.getElementById('lastName'),
    error: document.getElementById('lastNameError'),
    validate: (value) => value.trim().length >= 2,
    message: 'Введите фамилию.'
  },
  email: {
    input: document.getElementById('email'),
    error: document.getElementById('emailError'),
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    message: 'Введите корректный email.'
  },
  phone: {
    input: document.getElementById('phone'),
    error: document.getElementById('phoneError'),
    validate: (value) => value.trim().length >= 6,
    message: 'Введите телефон.'
  }
};

function showError(fieldKey, message) {
  const field = fields[fieldKey];
  field.error.textContent = message;
  field.input.classList.add('is-error');
  field.input.setAttribute('aria-invalid', 'true');
}

function clearError(fieldKey) {
  const field = fields[fieldKey];
  field.error.textContent = '';
  field.input.classList.remove('is-error');
  field.input.setAttribute('aria-invalid', 'false');
}

function validateField(fieldKey) {
  const field = fields[fieldKey];
  const value = field.input.value;

  if (!field.validate(value)) {
    showError(fieldKey, field.message);
    return false;
  }

  clearError(fieldKey);
  return true;
}

Object.keys(fields).forEach((fieldKey) => {
  fields[fieldKey].input.addEventListener('input', () => {
    validateField(fieldKey);
  });
});

function openModal() {
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  closeModalBtn.focus();
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  let isValid = true;

  Object.keys(fields).forEach((fieldKey) => {
    const valid = validateField(fieldKey);
    if (!valid) {
      isValid = false;
    }
  });

  if (!isValid) return;

  openModal();
  form.reset();

  Object.keys(fields).forEach((fieldKey) => {
    clearError(fieldKey);
  });
});

closeModalBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('is-open')) {
    closeModal();
  }
});