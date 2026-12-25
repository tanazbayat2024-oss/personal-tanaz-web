
// =====================================
// 1. منوی موبایل
// =====================================

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {

    const isOpen = navLinks.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', isOpen);

    menuButton.textContent = isOpen ? '✕' : '☰';

});


// بستن منو بعد از کلیک روی لینک ها

document.querySelectorAll('.nav-links a').forEach(link => {

    link.addEventListener('click', () => {

        navLinks.classList.remove('open');

        menuButton.setAttribute('aria-expanded', 'false');

        menuButton.textContent = '☰';

    });

});


// =====================================
// 2. انیمیشن ظاهر شدن بخش ها هنگام اسکرول
// =====================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


// فعال کردن انیمیشن برای تمام قسمت های سایت

document.querySelectorAll('.reveal').forEach(item => {

    observer.observe(item);

});


// =====================================
// 3. تغییر متن متحرک صفحه اصلی
// =====================================

const words = [

    'ایده رنگی',

    'ملودی‌های قشنگ',

    'طرح‌های تازه',

    'ماجراجویی‌های جدید'

];

const changingWord = document.getElementById('changing-word');

let wordIndex = 0;


// تغییر کلمات هر 2.2 ثانیه

setInterval(() => {

    changingWord.classList.add('word-out');

    setTimeout(() => {

        wordIndex = (wordIndex + 1) % words.length;

        changingWord.textContent = words[wordIndex];

        changingWord.classList.remove('word-out');

    }, 250);

}, 2200);


// =====================================
// 4. افکت نور دنبال کننده ماوس
// =====================================

const glow = document.querySelector('.cursor-glow');

window.addEventListener('mousemove', (event) => {

    glow.style.left = `${event.clientX}px`;

    glow.style.top = `${event.clientY}px`;

});


// =====================================
// 5. افکت حرکت کارت های مهارت
// =====================================

const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {

    card.addEventListener('mouseenter', () => {

        card.style.transform = 'translateY(-7px)';

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = '';

    });

});


// =====================================
// 6. انیمیشن ملایم استیکرها
// =====================================

const stickers = document.querySelectorAll('.float-sticker');

stickers.forEach((sticker, index) => {

    sticker.style.animationDelay = `${index * 0.4}s`;

});


// =====================================
// 7. نمایش سال در کنسول مرورگر
// =====================================

console.log('Welcome to my little universe! 💗');

console.log('Designed with love and creativity ✨');
