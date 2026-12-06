
const translations = {
    en: {
        home: 'Home',
        courses: 'Courses',
        about: 'About',
        login: 'Sign in',
        cart: 'Cart',
        dashboard: 'My courses',
        tag: 'Engineering • Language • Career',
        headline: 'Build your future in engineering.',
        intro: 'Develop technical expertise and the professional German you need to succeed in the engineering world.',
        explore: 'Explore courses',
        featured: 'Discover our courses',
        all: 'All courses',
        language: 'Technical German',
        construction: 'Construction',
        software: 'Software',
        details: 'View course',
        add: 'Add to cart',
        remove: 'Remove',
        empty: 'Your cart is empty.',
        total: 'Total',
        checkout: 'Checkout',
        demo: 'Prototype only. No real accounts, payments or course access are available.',
        email: 'Email (disabled in demo)',
        password: 'Password (disabled in demo)',
        register: 'Create account',
        aboutText: 'BAUinDE is an engineering education concept focused on technical skills and professional language for the German engineering environment.',
        search: 'Search courses',
        curriculum: 'Example curriculum',
        lesson1: 'Introduction and fundamentals',
        lesson2: 'Practical examples and terminology',
        lesson3: 'Review and exercises',
        foot: 'Engineering education • Prototype',
        noCourses: 'No purchased courses yet.',
        sample: 'Sample course',
        back: 'Back to courses',
        noResults: 'No matching courses.',
        level: 'Beginner / Intermediate'
    },

    de: {
        home: 'Startseite',
        courses: 'Kurse',
        about: 'Über uns',
        login: 'Anmelden',
        cart: 'Warenkorb',
        dashboard: 'Meine Kurse',
        tag: 'Ingenieurwesen • Sprache • Karriere',
        headline: 'Gestalte deine Zukunft im Ingenieurwesen.',
        intro: 'Entwickle technisches Fachwissen und die Deutschkenntnisse für deinen beruflichen Erfolg.',
        explore: 'Kurse entdecken',
        featured: 'Entdecke unsere Kurse',
        all: 'Alle Kurse',
        language: 'Technisches Deutsch',
        construction: 'Bauwesen',
        software: 'Software',
        details: 'Kurs ansehen',
        add: 'In den Warenkorb',
        remove: 'Entfernen',
        empty: 'Dein Warenkorb ist leer.',
        total: 'Gesamt',
        checkout: 'Zur Kasse',
        demo: 'Nur ein Prototyp. Keine echten Konten, Zahlungen oder Kurszugänge.',
        email: 'E-Mail (Demo)',
        password: 'Passwort (Demo)',
        register: 'Konto erstellen',
        aboutText: 'BAUinDE ist ein Bildungskonzept für technische Fachkenntnisse und Berufssprache im deutschen Ingenieurwesen.',
        search: 'Kurse suchen',
        curriculum: 'Beispielinhalte',
        lesson1: 'Einführung und Grundlagen',
        lesson2: 'Praxisbeispiele und Fachbegriffe',
        lesson3: 'Wiederholung und Übungen',
        foot: 'Ingenieurbildung • Prototyp',
        noCourses: 'Noch keine gekauften Kurse.',
        sample: 'Beispielkurs',
        back: 'Zurück zu den Kursen',
        noResults: 'Keine passenden Kurse.',
        level: 'Anfänger / Fortgeschrittene'
    },

    ar: {
        home: 'الرئيسية',
        courses: 'الدورات',
        about: 'من نحن',
        login: 'تسجيل الدخول',
        cart: 'السلة',
        dashboard: 'دوراتي',
        tag: 'الهندسة • اللغة • المسار المهني',
        headline: 'ابنِ مستقبلك في الهندسة.',
        intro: 'طوّر مهاراتك التقنية ولغتك الألمانية المهنية للنجاح في مجال الهندسة.',
        explore: 'استكشف الدورات',
        featured: 'اكتشف دوراتنا',
        all: 'جميع الدورات',
        language: 'الألمانية التقنية',
        construction: 'البناء',
        software: 'البرمجيات',
        details: 'عرض الدورة',
        add: 'أضف إلى السلة',
        remove: 'إزالة',
        empty: 'سلتك فارغة.',
        total: 'المجموع',
        checkout: 'الدفع',
        demo: 'نسخة تجريبية فقط. لا توجد حسابات أو مدفوعات أو صلاحيات حقيقية.',
        email: 'البريد الإلكتروني (تجريبي)',
        password: 'كلمة المرور (تجريبي)',
        register: 'إنشاء حساب',
        aboutText: 'BAUinDE منصة تعليمية مقترحة لتطوير المهارات التقنية واللغة المهنية في بيئة الهندسة الألمانية.',
        search: 'ابحث عن دورة',
        curriculum: 'مثال على محتوى الدورة',
        lesson1: 'المقدمة والأساسيات',
        lesson2: 'أمثلة عملية ومصطلحات',
        lesson3: 'المراجعة والتمارين',
        foot: 'التعليم الهندسي • نسخة تجريبية',
        noCourses: 'لا توجد دورات مشتراة بعد.',
        sample: 'دورة نموذجية',
        back: 'العودة إلى الدورات',
        noResults: 'لا توجد نتائج.',
        level: 'مبتدئ / متوسط'
    }
};


/* Course data */

const courses = [
    {
        id: 1,
        category: 'language',
        icon: 'Aa',
        price: 49,

        title: {
            en: 'German for Engineers',
            de: 'Deutsch für Ingenieure',
            ar: 'الألمانية للمهندسين'
        },

        desc: {
            en: 'Technical vocabulary and everyday workplace communication.',
            de: 'Fachwortschatz und Kommunikation im Berufsalltag.',
            ar: 'المصطلحات التقنية والتواصل اليومي في العمل.'
        }
    },

    {
        id: 2,
        category: 'construction',
        icon: '▱',
        price: 79,

        title: {
            en: 'Construction Fundamentals',
            de: 'Grundlagen des Bauwesens',
            ar: 'أساسيات البناء'
        },

        desc: {
            en: 'Explore materials, building processes and technical drawings.',
            de: 'Baustoffe, Bauprozesse und technische Zeichnungen.',
            ar: 'مواد البناء وعمليات التشييد والرسومات التقنية.'
        }
    },

    {
        id: 3,
        category: 'software',
        icon: '⌘',
        price: 89,

        title: {
            en: 'Introduction to BIM',
            de: 'Einführung in BIM',
            ar: 'مقدمة في نمذجة معلومات البناء'
        },

        desc: {
            en: 'Learn the basics of digital building information modelling.',
            de: 'Grundlagen der digitalen Bauwerksmodellierung.',
            ar: 'تعلم أساسيات نمذجة معلومات البناء الرقمية.'
        }
    },

    {
        id: 4,
        category: 'language',
        icon: '✎',
        price: 39,

        title: {
            en: 'Technical Documentation',
            de: 'Technische Dokumentation',
            ar: 'التوثيق التقني'
        },

        desc: {
            en: 'Write clear technical reports and professional documents.',
            de: 'Technische Berichte und professionelle Dokumente verfassen.',
            ar: 'كتابة التقارير التقنية والوثائق المهنية.'
        }
    }
];


/* Application state */

let lang = 'en';
let cart = [];
let category = 'all';
let search = '';

const app = document.querySelector('#app');


/* Load saved language */

try {
    const savedLanguage = localStorage.getItem('bau-language');

    if (Object.hasOwn(translations, savedLanguage)) {
        lang = savedLanguage;
    }
} catch (error) {
    // Use English if local storage is unavailable.
}


/* Translation and currency formatting */

function t(key) {
    return translations[lang][key];
}


function money(value) {
    const formatter = new Intl.NumberFormat(lang, {
        style: 'currency',
        currency: 'EUR'
    });

    return formatter.format(value);
}


/* Reusable button */

function buttonLink(route, label, extra = '') {
    return `
        <a class="btn ${extra}" href="#${route}">
            ${label}
        </a>
    `;
}


/* Reusable course card */

function courseCard(course) {
    return `
        <article class="card">

            <div class="cover" aria-hidden="true">
                ${course.icon}
            </div>

            <div class="cardbody">

                <div class="eyebrow">
                    ${t(course.category)} · ${t('sample')}
                </div>

                <h3>${course.title[lang]}</h3>

                <p>${course.desc[lang]}</p>

                <div class="spread">

                    <strong>${money(course.price)}</strong>

                    ${buttonLink(
                        'course/' + course.id,
                        t('details'),
                        'secondary'
                    )}

                </div>

            </div>

        </article>
    `;
}


/* Course catalogue filtering */

function updateCatalog() {
    const results = courses.filter(function (course) {
        const matchesCategory =
            category === 'all' ||
            course.category === category;

        const courseText =
            course.title[lang] + ' ' + course.desc[lang];

        const matchesSearch = courseText
            .toLowerCase()
            .includes(search.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    const resultsContainer = document.querySelector('#results');

    if (results.length > 0) {
        resultsContainer.innerHTML = results
            .map(courseCard)
            .join('');
    } else {
        resultsContainer.innerHTML = `
            <p>${t('noResults')}</p>
        `;
    }
}


/* Header and navigation */

function renderNavigation(route) {
    const navigationItems = [
        'home',
        'courses',
        'about',
        'dashboard',
        'login',
        'cart'
    ];

    const navigation = document.querySelector('#nav');

    navigation.innerHTML = navigationItems.map(function (item) {
        let label = t(item);

        if (item === 'cart') {
            label += ' (' + cart.length + ')';
        }

        return `
            <a href="#${item}">
                ${label}
            </a>
        `;
    }).join('');

    const navigationLinks = document.querySelectorAll('#nav a');

    navigationLinks.forEach(function (link) {
        if (link.getAttribute('href') === '#' + route) {
            link.setAttribute('aria-current', 'page');
        }
    });
}


/* Footer */

function renderFooter() {
    document.querySelector('#foot').textContent = t('foot');

    document.querySelector('#aboutLink').textContent = t('about');
}


/* Homepage */

function renderHome() {
    const featuredCourses = courses
        .slice(0, 3)
        .map(courseCard)
        .join('');

    app.innerHTML = `
        <section class="hero">

            <div>

                <div class="eyebrow">
                    ${t('tag')}
                </div>

                <h1>${t('headline')}</h1>

                <p>${t('intro')}</p>

                ${buttonLink('courses', t('explore'))}

            </div>

            <div class="blueprint">

                <svg
                    viewBox="0 0 360 240"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    aria-label="Architectural line drawing"
                >

                    <path
                        opacity=".3"
                        d="
                            M0 40H360
                            M0 80H360
                            M0 120H360
                            M0 160H360
                            M0 200H360
                            M40 0V240
                            M80 0V240
                            M120 0V240
                            M160 0V240
                            M200 0V240
                            M240 0V240
                            M280 0V240
                            M320 0V240
                        "
                    />

                    <path
                        d="
                            M50 190L50 90 170 30 300 90 300 190 170 225Z
                            M50 90L170 150 300 90
                            M170 150V225
                            M170 30V150
                            M90 110V202
                            M130 130V214
                            M210 130V214
                            M255 110V202
                            M50 140L170 188 300 140
                        "
                    />

                    <path
                        stroke-dasharray="5 5"
                        d="M25 190H330M170 10V235"
                    />

                </svg>

            </div>

        </section>

        <section class="section">

            <h2>${t('featured')}</h2>

            <div class="cards">
                ${featuredCourses}
            </div>

        </section>
    `;
}


/* Course catalogue page */

function renderCourses() {
    const categories = [
        'all',
        'language',
        'construction',
        'software'
    ];

    const categoryButtons = categories.map(function (item) {
        let buttonClass = 'secondary';

        if (category === item) {
            buttonClass = 'active';
        }

        return `
            <button
                data-category="${item}"
                class="${buttonClass}"
            >
                ${t(item)}
            </button>
        `;
    }).join('');

    app.innerHTML = `
        <section class="section">

            <h1>${t('all')}</h1>

            <input
                id="search"
                placeholder="${t('search')}"
                aria-label="${t('search')}"
            >

            <div class="tabs">
                ${categoryButtons}
            </div>

            <div class="cards" id="results"></div>

        </section>
    `;

    const searchInput = document.querySelector('#search');

    searchInput.value = search;

    searchInput.oninput = function () {
        search = searchInput.value;
        updateCatalog();
    };

    updateCatalog();
}


/* Individual course page */

function renderCourseDetails(route) {
    const courseId = Number(route.split('/')[1]);

    const course = courses.find(function (item) {
        return item.id === courseId;
    });

    if (!course) {
        location.hash = 'courses';
        return;
    }

    app.innerHTML = `
        <section class="section">

            ${buttonLink(
                'courses',
                t('back'),
                'secondary'
            )}

            <h1>${course.title[lang]}</h1>

            <p>${course.desc[lang]}</p>

            <div class="notice">
                ${t('sample')} · ${t('level')}
            </div>

            <h2>${t('curriculum')}</h2>

            <ol>
                <li>${t('lesson1')}</li>
                <li>${t('lesson2')}</li>
                <li>${t('lesson3')}</li>
            </ol>

            <div class="spread">

                <h2>${money(course.price)}</h2>

                <button data-add="${course.id}">
                    ${t('add')}
                </button>

            </div>

        </section>
    `;
}


/* Shopping cart page */

function renderCart() {
    const items = courses.filter(function (course) {
        return cart.includes(course.id);
    });

    let cartContent = '';

    if (items.length === 0) {
        cartContent = `
            <p>${t('empty')}</p>
        `;
    } else {
        cartContent = items.map(function (course) {
            return `
                <div class="notice spread">

                    <strong>${course.title[lang]}</strong>

                    <span>${money(course.price)}</span>

                    <button
                        class="secondary"
                        data-remove="${course.id}"
                    >
                        ${t('remove')}
                    </button>

                </div>
            `;
        }).join('');
    }

    let totalPrice = 0;

    items.forEach(function (course) {
        totalPrice += course.price;
    });

    app.innerHTML = `
        <section class="section">

            <h1>${t('cart')}</h1>

            ${cartContent}

            <h2>
                ${t('total')}: ${money(totalPrice)}
            </h2>

            <div class="notice">
                ${t('demo')}
            </div>

            <button disabled>
                ${t('checkout')}
            </button>

        </section>
    `;
}


/* Login and registration page */

function renderAuth(route) {
    let alternateRoute = 'login';

    if (route === 'login') {
        alternateRoute = 'register';
    }

    app.innerHTML = `
        <section class="auth-shell">

            <aside class="auth-art">

                <img
                    src="assets/logo.jpeg"
                    alt="BAUinDE"
                >

                <div class="eyebrow">
                    BAUinDE · ${t('tag')}
                </div>

                <h2>${t('headline')}</h2>

                <p>${t('intro')}</p>

            </aside>

            <div class="auth-form">

                <h1>${t(route)}</h1>

                <p>${t('dashboard')}</p>

                <label>

                    ${t('email')}

                    <input
                        disabled
                        type="email"
                        placeholder="name@example.com"
                    >

                </label>

                <label>

                    ${t('password')}

                    <input
                        disabled
                        type="password"
                        placeholder="••••••••"
                    >

                </label>

                <button disabled>
                    ${t(route)}
                </button>

                <p class="notice">
                    ${t('demo')}
                </p>

                ${buttonLink(
                    alternateRoute,
                    t(alternateRoute),
                    'secondary'
                )}

            </div>

        </section>
    `;
}


/* Student dashboard */

function renderDashboard() {
    app.innerHTML = `
        <section class="section">

            <h1>${t('dashboard')}</h1>

            <p>${t('noCourses')}</p>

            <div class="notice">
                ${t('demo')}
            </div>

            ${buttonLink('courses', t('explore'))}

        </section>
    `;
}


/* About page */

function renderAbout() {
    app.innerHTML = `
        <section class="section">

            <h1>${t('about')}</h1>

            <p>${t('aboutText')}</p>

        </section>
    `;
}


/* Main page renderer */

function render() {
    document.documentElement.lang = lang;

    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
    }

    let route = location.hash.slice(1);

    if (route === '') {
        route = 'home';
    }

    renderNavigation(route);
    renderFooter();

    if (route === 'home') {
        renderHome();
    } else if (route === 'courses') {
        renderCourses();
    } else if (route.startsWith('course/')) {
        renderCourseDetails(route);
    } else if (route === 'cart') {
        renderCart();
    } else if (route === 'login' || route === 'register') {
        renderAuth(route);
    } else if (route === 'dashboard') {
        renderDashboard();
    } else {
        renderAbout();
    }
}


/* Language selection */

const languageSelector = document.querySelector('#language');

languageSelector.value = lang;

languageSelector.onchange = function (event) {
    lang = event.target.value;

    try {
        localStorage.setItem('bau-language', lang);
    } catch (error) {
        // Continue if local storage is unavailable.
    }

    search = '';

    render();
};


/* Navigation event */

window.addEventListener('hashchange', function () {
    render();
    window.scrollTo(0, 0);
});


/* Button events */

app.addEventListener('click', function (event) {
    const target = event.target.closest('button');

    if (!target) {
        return;
    }

    if (target.dataset.category) {
        category = target.dataset.category;

        render();
    }

    if (target.dataset.add) {
        const courseId = Number(target.dataset.add);

        if (!cart.includes(courseId)) {
            cart.push(courseId);
        }

        location.hash = 'cart';
    }

    if (target.dataset.remove) {
        const courseId = Number(target.dataset.remove);

        cart = cart.filter(function (id) {
            return id !== courseId;
        });

        render();
    }
});


/* Start application */

render();
