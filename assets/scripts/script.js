// ============================================
// ЗМІННІ ТА КОНСТАНТИ
// ============================================

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Контактна форма
const contactForm = document.querySelector('.contact__form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

// Поп-ап замовлення
const orderForm = document.querySelector('.popup-order__form');
const orderNameInput = document.getElementById('popup-order__name');
const orderEmailInput = document.getElementById('popup-order__email');
const orderSeatsInput = document.getElementById('popup-order__seats');
const seatsInput = document.getElementById('popup-order__seats');
const seatsPlus = document.getElementById('seats-plus');
const seatsMinus = document.getElementById('seats-minus');
const closePopupBtn = document.getElementById('popup-order__close');

// Бургер
const burger = document.getElementById('burger');
const nav = document.querySelector('.header__nav');

// Галерея
const galleryPopup = document.getElementById('popup-gallery');
const galleryClose = document.getElementById('gallery-close');
const galleryPrev = document.getElementById('gallery-prev');
const galleryNext = document.getElementById('gallery-next');
const galleryTrack = document.querySelector('.popup-gallery__track');
const galleryDots = document.querySelectorAll('.popup-gallery__dot');
const galleryLink = document.getElementById('gallery-open');
let currentSlide = 0;
const totalSlides = document.querySelectorAll('.popup-gallery__item').length;


// ============================================
// ДОПОМІЖНІ ФУНКЦІЇ
// ============================================

function showError(id, msg) {
    const error = document.getElementById(id);
    error.textContent = msg;
    error.classList.add('error--visible');
}

function clearErrors(id) {
    const errorSpan = document.getElementById(id);
    errorSpan.classList.remove('error--visible');
}

function showSuccess(msg, successId, formClass) {
    const success = document.getElementById(successId);
    const form = document.querySelector(formClass);
    success.textContent = msg;
    success.classList.add('success--visible');
    form.reset();
    setTimeout(() => success.classList.remove('success--visible'), 4000);
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('toast--visible');
    setTimeout(() => toast.classList.remove('toast--visible'), 4000);
}


// ============================================
// КОНТАКТНА ФОРМА
// ============================================

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = contactForm.elements['name'].value.trim();
    const email = contactForm.elements['email'].value.trim();
    const message = contactForm.elements['message'].value.trim();

    if (!name || name.length < 2) {
        showError('name-error', "Введіть ім'я (мінімум 2 символи)");
        return;
    }

    if (!email || !emailRegex.test(email)) {
        showError('email-error', 'Введіть коректний email');
        return;
    }

    if (!message || message.length < 10) {
        const charsCount = 10 - message.length;
        charsCount === 10
            ? showError('message-error', 'Повідомлення має містити мінімум 10 символів')
            : showError('message-error', `Ще символів: ${charsCount}.`);
        return;
    }

    showSuccess('Дякуємо! Ваше повідомлення відправлено', 'form-success', '.contact__form');
});

nameInput.addEventListener('input', () => clearErrors('name-error'));
emailInput.addEventListener('input', () => clearErrors('email-error'));
messageInput.addEventListener('input', () => clearErrors('message-error'));


// ============================================
// ПОП-АП ЗАМОВЛЕННЯ КВИТКІВ
// ============================================

seatsPlus.addEventListener('click', () => {
    if (seatsInput.value < 10) {
        seatsInput.value++;
        clearErrors('popup-order__seats-error');
    }
});

seatsMinus.addEventListener('click', () => {
    if (seatsInput.value > 1) {
        seatsInput.value--;
        clearErrors('popup-order__seats-error');
    }
});

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = orderForm.elements['name'].value.trim();
    const email = orderForm.elements['email'].value.trim();
    const seats = parseInt(orderForm.elements['seats'].value);

    if (!seats || seats < 1 || seats > 10) {
        showError('popup-order__seats-error', 'Від 1 до 10 місць');
        return;
    }

    if (!name || name.length < 2) {
        showError('popup-order__name-error', "Введіть ім'я (мін. 2 символи)");
        return;
    }

    if (!email || !emailRegex.test(email)) {
        showError('popup-order__email-error', 'Введіть коректний email');
        return;
    }

    const params = new URLSearchParams({ name, email, seats });
    window.location.href = `?${params}`;
});

orderNameInput.addEventListener('input', () => clearErrors('popup-order__name-error'));
orderEmailInput.addEventListener('input', () => clearErrors('popup-order__email-error'));
orderSeatsInput.addEventListener('input', () => clearErrors('popup-order__seats-error'));

closePopupBtn.addEventListener('click', () => {
    document.querySelector('.popup-order').classList.remove('popup-order--visible');
});


// ============================================
// КНОПКИ КОНЦЕРТІВ
// ============================================

document.querySelectorAll('.concerts__btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        document.querySelector('.popup-order__city').textContent = btn.dataset.place;
        document.querySelector('.popup-order__date').textContent = btn.dataset.time;
        document.querySelector('.popup-order').classList.add('popup-order--visible');
    });
});


// ============================================
// БУРГЕР МЕНЮ
// ============================================

burger.addEventListener('click', () => {
    nav.classList.toggle('header__nav--open');
    burger.classList.toggle('header__burger--open');
});


// ============================================
// ГАЛЕРЕЯ
// ============================================

function goToSlide(index) {
    currentSlide = index;
    galleryTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    galleryDots.forEach((dot, i) => {
        dot.classList.toggle('popup-gallery__dot--active', i === currentSlide);
    });
}

galleryLink.addEventListener('click', (e) => {
    e.preventDefault();
    galleryPopup.classList.add('popup-gallery--visible');
});

galleryClose.addEventListener('click', () => {
    galleryPopup.classList.remove('popup-gallery--visible');
});

galleryPopup.addEventListener('click', (e) => {
    if (e.target === galleryPopup) {
        galleryPopup.classList.remove('popup-gallery--visible');
    }
});

galleryNext.addEventListener('click', () => {
    goToSlide(currentSlide < totalSlides - 1 ? currentSlide + 1 : 0);
});

galleryPrev.addEventListener('click', () => {
    goToSlide(currentSlide > 0 ? currentSlide - 1 : totalSlides - 1);
});

galleryDots.forEach((dot, i) => {
    dot.addEventListener('click', () => goToSlide(i));
});


// ============================================
// LOAD ПОДІЯ — ПЕРЕВІРКА GET ПАРАМЕТРІВ
// ============================================

window.addEventListener('load', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('seats')) {
        showToast('Дякуємо! Квиток заброньовано');
        history.replaceState(null, '', window.location.pathname);
    }
});