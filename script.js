/* =========================================
   IVANNA • nail studio — JavaScript
   ========================================= */

// ===== TRANSLATIONS =====
const translations = {
    cs: {
        nav_about: 'O mně',
        nav_services: 'Služby',
        nav_gallery: 'Galerie',
        nav_reviews: 'Recenze',
        nav_contact: 'Kontakt',
        nav_cta: 'Objednat se',
        hero_badge: '✨ Profesionální péče o vaše nehty',
        hero_subtitle: 'Krása je v detailech. Svěřte své ruce do profesionální péče.',
        hero_cta: 'Objednat se',
        hero_services: 'Naše služby',
        about_tag: 'Příběh',
        about_title: 'O mně',
        about_text1: 'Jmenuji se Ivanna Pishta a manikúra je mou vášní. Každý nehet je pro mě malé umělecké plátno, na kterém tvořím krásu.',
        about_text2: 'Věřím, že krásné nehty dokáží zvednout sebevědomí a rozjasnit den. Proto ke každé klientce přistupuji individuálně a s maximální péčí.',
        stat_clients: 'Spokojených klientek',
        stat_designs: 'Unikátních designů',
        stat_years: 'Let zkušeností',
        services_tag: 'Co nabízím',
        services_title: 'Služby & Ceník',
        services_desc: 'Vyberte si z nabídky profesionálních služeb přizpůsobených vašim přáním.',
        table_service: 'Služba',
        table_desc: 'Popis',
        table_price: 'Cena',
        s1_name: 'Klasická manikúra',
        s1_desc: 'Úprava, výživa',
        s2_name: 'P.Shine',
        s2_desc: 'Japonská manikúra',
        s3_name: 'Gellak / Shellac',
        s3_desc: 'Vč. manikúry',
        s4_name: 'Nová modeláž',
        s4_desc: 'Gel / Polygel',
        s5_name: 'Doplnění modeláže',
        s5_desc: 'Korekce',
        s6_name: 'Odstranění materiálu',
        s6_desc: 'Bez nové aplikace',
        s7_name: 'Zdobení (Nail Art)',
        s7_desc: 'Za každý nehet',
        services_note: '💡 Ceny jsou orientační a mohou se lišit podle náročnosti designu. Pro přesnou kalkulaci mě kontaktujte.',
        gallery_tag: 'Portfolio',
        gallery_title: 'Galerie prací',
        gallery_desc: 'Prohlédněte si ukázky mé práce a najděte inspiraci pro vaše nehty.',
        g1_label: 'French manikúra',
        g2_label: 'Klasická manikúra',
        g3_label: 'Nail art',
        reviews_tag: 'Hodnocení',
        reviews_title: 'Co říkají klientky',
        r1_text: '"Ivanna je úžasná! Nehty drží perfektně a design je vždy přesně podle mých představ. Doporučuji všem!"',
        r2_text: '"Konečně jsem našla svou nehtařku! Profesionální přístup, krásné prostředí a vždy úžasný výsledek."',
        r3_text: '"Skvělá práce a příjemná atmosféra. Ivanna vždy poradí s designem a výsledek předčí očekávání."',
        r1_date: 'Stálá klientka',
        r2_date: 'Stálá klientka',
        r3_date: 'Stálá klientka',
        contact_tag: 'Spojte se se mnou',
        contact_title: 'Kontakt',
        contact_phone_label: 'Telefon',
        contact_address_label: 'Adresa',
        contact_hours_label: '🕐 Otevírací doba',
        hours_weekdays: 'Po — Pá:',
        hours_saturday: 'So:',
        hours_sunday: 'Ne:',
        hours_closed: 'Zavřeno',
        form_title: 'Napište mi',
        form_name: 'Jméno',
        form_phone: 'Telefon',
        form_message: 'Zpráva',
        form_submit: 'Odeslat zprávu',
        footer_tagline: 'Krása je v detailech',
        footer_rights: 'Všechna práva vyhrazena.',
    },
    ua: {
        nav_about: 'Про мене',
        nav_services: 'Послуги',
        nav_gallery: 'Галерея',
        nav_reviews: 'Відгуки',
        nav_contact: 'Контакт',
        nav_cta: 'Записатися',
        hero_badge: '✨ Професійний догляд за вашими нігтями',
        hero_subtitle: 'Краса — у деталях. Довірте свої руки професійному догляду.',
        hero_cta: 'Записатися',
        hero_services: 'Наші послуги',
        about_tag: 'Історія',
        about_title: 'Про мене',
        about_text1: 'Мене звати Іванна Пішта, і манікюр — це моя пристрасть. Кожен ніготь — це маленьке полотно, на якому я створюю красу.',
        about_text2: 'Я вірю, що красиві нігті здатні підняти самооцінку та зробити день яскравішим. Тому до кожної клієнтки підходжу індивідуально та з максимальною увагою.',
        stat_clients: 'Задоволених клієнток',
        stat_designs: 'Унікальних дизайнів',
        stat_years: 'Років досвіду',
        services_tag: 'Що пропоную',
        services_title: 'Послуги & Прайс',
        services_desc: 'Оберіть з переліку професійних послуг, адаптованих під ваші побажання.',
        table_service: 'Послуга',
        table_desc: 'Опис',
        table_price: 'Ціна',
        s1_name: 'Класичний манікюр',
        s1_desc: 'Корекція, живлення',
        s2_name: 'P.Shine',
        s2_desc: 'Японський манікюр',
        s3_name: 'Гель-лак / Shellac',
        s3_desc: 'Включно з манікюром',
        s4_name: 'Нове моделювання',
        s4_desc: 'Гель / Полігель',
        s5_name: 'Доповнення моделювання',
        s5_desc: 'Корекція',
        s6_name: 'Зняття матеріалу',
        s6_desc: 'Без нового нанесення',
        s7_name: 'Дизайн (Nail Art)',
        s7_desc: 'За кожен ніготь',
        services_note: '💡 Ціни є орієнтовними і можуть відрізнятися залежно від складності дизайну. Для точного розрахунку зв\'яжіться зі мною.',
        gallery_tag: 'Портфоліо',
        gallery_title: 'Галерея робіт',
        gallery_desc: 'Перегляньте зразки моєї роботи та знайдіть натхнення для ваших нігтів.',
        g1_label: 'Французький манікюр',
        g2_label: 'Класичний манікюр',
        g3_label: 'Nail art',
        reviews_tag: 'Відгуки',
        reviews_title: 'Що кажуть клієнтки',
        r1_text: '"Іванна чудова! Нігті тримаються ідеально, а дизайн завжди точно за моїми побажаннями. Рекомендую всім!"',
        r2_text: '"Нарешті я знайшла свого майстра! Професійний підхід, затишна атмосфера та завжди чудовий результат."',
        r3_text: '"Відмінна робота і приємна атмосфера. Іванна завжди поради з дизайном, і результат перевершує очікування."',
        r1_date: 'Постійна клієнтка',
        r2_date: 'Постійна клієнтка',
        r3_date: 'Постійна клієнтка',
        contact_tag: 'Зв\'яжіться зі мною',
        contact_title: 'Контакт',
        contact_phone_label: 'Телефон',
        contact_address_label: 'Адреса',
        contact_hours_label: '🕐 Години роботи',
        hours_weekdays: 'Пн — Пт:',
        hours_saturday: 'Сб:',
        hours_sunday: 'Нд:',
        hours_closed: 'Зачинено',
        form_title: 'Напишіть мені',
        form_name: 'Ім\'я',
        form_phone: 'Телефон',
        form_message: 'Повідомлення',
        form_submit: 'Надіслати повідомлення',
        footer_tagline: 'Краса — у деталях',
        footer_rights: 'Усі права захищені.',
    },
    en: {
        nav_about: 'About',
        nav_services: 'Services',
        nav_gallery: 'Gallery',
        nav_reviews: 'Reviews',
        nav_contact: 'Contact',
        nav_cta: 'Book Now',
        hero_badge: '✨ Professional nail care',
        hero_subtitle: 'Beauty is in the details. Trust your hands to professional care.',
        hero_cta: 'Book Now',
        hero_services: 'Our Services',
        about_tag: 'Story',
        about_title: 'About Me',
        about_text1: 'My name is Ivanna Pishta and manicure is my passion. Every nail is a small artistic canvas on which I create beauty.',
        about_text2: 'I believe that beautiful nails can boost confidence and brighten your day. That\'s why I approach every client individually with maximum care.',
        stat_clients: 'Happy Clients',
        stat_designs: 'Unique Designs',
        stat_years: 'Years of Experience',
        services_tag: 'What I Offer',
        services_title: 'Services & Pricing',
        services_desc: 'Choose from a range of professional services tailored to your wishes.',
        table_service: 'Service',
        table_desc: 'Description',
        table_price: 'Price',
        s1_name: 'Classic Manicure',
        s1_desc: 'Shaping, nourishing',
        s2_name: 'P.Shine',
        s2_desc: 'Japanese manicure',
        s3_name: 'Gel Polish / Shellac',
        s3_desc: 'Including manicure',
        s4_name: 'New Nail Modeling',
        s4_desc: 'Gel / Polygel',
        s5_name: 'Modeling Refill',
        s5_desc: 'Correction',
        s6_name: 'Material Removal',
        s6_desc: 'Without new application',
        s7_name: 'Nail Art / Design',
        s7_desc: 'Per nail',
        services_note: '💡 Prices are indicative and may vary depending on design complexity. Contact me for an exact quote.',
        gallery_tag: 'Portfolio',
        gallery_title: 'Gallery',
        gallery_desc: 'Browse my work and find inspiration for your nails.',
        g1_label: 'French Manicure',
        g2_label: 'Classic Manicure',
        g3_label: 'Nail Art',
        reviews_tag: 'Testimonials',
        reviews_title: 'What Clients Say',
        r1_text: '"Ivanna is amazing! The nails hold perfectly and the design is always exactly what I imagined. Highly recommend!"',
        r2_text: '"I finally found my nail artist! Professional approach, beautiful atmosphere and always an amazing result."',
        r3_text: '"Great work and pleasant atmosphere. Ivanna always helps with design ideas and the result exceeds expectations."',
        r1_date: 'Regular Client',
        r2_date: 'Regular Client',
        r3_date: 'Regular Client',
        contact_tag: 'Get in Touch',
        contact_title: 'Contact',
        contact_phone_label: 'Phone',
        contact_address_label: 'Address',
        contact_hours_label: '🕐 Opening Hours',
        hours_weekdays: 'Mon — Fri:',
        hours_saturday: 'Sat:',
        hours_sunday: 'Sun:',
        hours_closed: 'Closed',
        form_title: 'Write to Me',
        form_name: 'Name',
        form_phone: 'Phone',
        form_message: 'Message',
        form_submit: 'Send Message',
        footer_tagline: 'Beauty is in the details',
        footer_rights: 'All rights reserved.',
    }
};

let currentLang = 'cs';

function setLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.textContent = dict[key];
        }
    });

    // Update lang attribute
    document.documentElement.lang = lang === 'ua' ? 'uk' : lang;

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Save preference
    localStorage.setItem('ivanna-lang', lang);
}

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

function handleNavScroll() {
    const currentScroll = window.scrollY;
    
    if (currentScroll > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
}

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== LANGUAGE SWITCHER =====
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        setLanguage(btn.dataset.lang);
    });
});

// ===== SCROLL REVEAL ANIMATIONS =====
function revealElements() {
    const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        const triggerBottom = window.innerHeight * 0.85;
        const delay = parseInt(el.dataset.delay) || 0;

        if (rect.top < triggerBottom) {
            setTimeout(() => {
                el.classList.add('revealed');
            }, delay);
        }
    });
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');

    counters.forEach(counter => {
        if (counter.dataset.animated) return;

        const rect = counter.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.9) return;

        counter.dataset.animated = 'true';
        const target = parseInt(counter.dataset.count);
        const duration = 2000;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            
            counter.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        }

        requestAnimationFrame(updateCounter);
    });
}

// ===== GALLERY LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const galleryItems = document.querySelectorAll('.gallery-item');

let currentImageIndex = 0;
const galleryImages = [];

galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    galleryImages.push(img.src);

    item.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox(img.src);
    });
});

function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex];
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentImageIndex];
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', nextImage);
lightboxPrev.addEventListener('click', prevImage);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('formName').value;
    const email = document.getElementById('formEmail').value;
    const phone = document.getElementById('formPhone').value;
    const message = document.getElementById('formMessage').value;

    // Visual feedback
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    const successMessages = {
        cs: '✓ Zpráva odeslána!',
        ua: '✓ Повідомлення надіслано!',
        en: '✓ Message sent!'
    };

    btn.textContent = successMessages[currentLang] || successMessages.cs;
    btn.style.background = 'linear-gradient(135deg, #4a9e6a, #6bc48a)';

    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        contactForm.reset();
    }, 3000);
});

// ===== SMOOTH SCROLL for all anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== ACTIVE NAV LINK HIGHLIGHT =====
function highlightActiveNav() {
    const sections = document.querySelectorAll('.section');
    const navLinksAll = document.querySelectorAll('.nav-links a');
    
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinksAll.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.style.color = 'var(--color-white)';
        }
    });
}

// ===== PARALLAX HERO =====
function parallaxHero() {
    const heroImg = document.querySelector('.hero-img');
    if (heroImg && window.scrollY < window.innerHeight) {
        heroImg.style.transform = `scale(${1.05 + window.scrollY * 0.0001}) translateY(${window.scrollY * 0.2}px)`;
    }
}

// ===== EVENT LISTENERS =====
window.addEventListener('scroll', () => {
    handleNavScroll();
    revealElements();
    animateCounters();
    highlightActiveNav();
    parallaxHero();
}, { passive: true });

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    // Load saved language
    const savedLang = localStorage.getItem('ivanna-lang');
    if (savedLang && translations[savedLang]) {
        setLanguage(savedLang);
    }

    // Initial reveal
    setTimeout(revealElements, 300);
    handleNavScroll();
});
