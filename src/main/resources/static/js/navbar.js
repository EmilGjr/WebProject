// 1. Функция за брояча
function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (!countElement) return;
    const cart = JSON.parse(localStorage.getItem('lego_cart')) || [];
    const total = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
    countElement.innerText = total;
    countElement.style.display = total > 0 ? "flex" : "none";
}

// 2. Функция за "Всички" (ВЕЧЕ С ФИКСИРАНА ВИСОЧИНА)
window.forceScroll = function(event) {
    const isIndex = window.location.pathname.endsWith('index.html') ||
                    window.location.pathname === '/' ||
                    window.location.pathname.endsWith('/');

    if (isIndex) {
        event.preventDefault();
        const target = document.getElementById('product-grid');
        const scrollPos = window.pageYOffset;

        if (target) {
            // ЗАЩИТА ПРОТИВ ПОДСКАЧАНЕ
            document.body.style.minHeight = document.documentElement.scrollHeight + 'px';
            target.style.minHeight = target.offsetHeight + 'px';

            window.history.pushState({}, '', window.location.pathname);

            if (typeof loadProducts === 'function') {
                loadProducts();
            }

            window.scrollTo(0, scrollPos);

            setTimeout(() => {
                const offset = 100;
                const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
                window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });

                // Връщаме нормалната височина
                setTimeout(() => {
                    target.style.minHeight = 'auto';
                    document.body.style.minHeight = 'auto';
                }, 800);
            }, 50);
        }
    } else {
        window.location.href = "index.html?scroll=true";
    }
};

// 3. Функция за филтриране (ЕДИНСТВЕНА ВЕРСИЯ)
window.filterAndScroll = function(category, event) {
    const isIndex = window.location.pathname.endsWith('index.html') ||
                    window.location.pathname === '/' ||
                    window.location.pathname.endsWith('/');

    if (isIndex) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }

        const target = document.getElementById('product-grid');
        const scrollPos = window.pageYOffset;

        if (target) {
            // ЗАЩИТА ПРОТИВ ПОДСКАЧАНЕ
            document.body.style.minHeight = document.documentElement.scrollHeight + 'px';
            target.style.minHeight = target.offsetHeight + 'px';

            const newUrl = window.location.pathname + '?category=' + encodeURIComponent(category);
            window.history.pushState({ path: newUrl }, '', newUrl);

            if (typeof loadProducts === 'function') {
                loadProducts();
            }

            window.scrollTo(0, scrollPos);

            setTimeout(() => {
                const offset = 100;
                const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
                window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });

                setTimeout(() => {
                    target.style.minHeight = 'auto';
                    document.body.style.minHeight = 'auto';
                }, 800);
            }, 50);
        }
    } else {
        window.location.href = `index.html?category=${encodeURIComponent(category)}&scroll=true`;
    }
};

document.addEventListener("DOMContentLoaded", function() {
    // СКРОЛ ПРИ ИДВАНЕ ОТ ДРУГА СТРАНИЦА
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('scroll') === 'true') {
        setTimeout(() => {
            const target = document.getElementById('product-grid');
            if (target) {
                const offset = 100;
                const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
                window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
            }
        }, 600);
    }

    // ГЕНЕРИРАНЕ НА НАВБАР
    const navPlaceholder = document.getElementById('nav-placeholder');
    if (!navPlaceholder) return;

    const categories = ["Cars", "Nature", "Cyberpunk", "Architecture"];
    const categoryLinks = categories.map(name =>
        `<a href="javascript:void(0)" onclick="filterAndScroll('${name}', event)" class="block px-6 py-2 hover:bg-white/5 transition">${name}</a>`
    ).join('');


        navPlaceholder.innerHTML = `
        <nav id="main-nav" class="glass-nav fixed w-full top-0 left-0 z-[9999]" style="height: 80px; display: flex; align-items: center; background: rgba(10, 10, 10, 0.8); backdrop-filter: blur(15px); border-bottom: 1px solid rgba(255, 255, 255, 0.1);">
            <div class="w-full max-w-[1800px] mx-auto flex justify-between items-center h-full px-6 md:px-12">

                <a href="index.html" class="flex items-center space-x-3 group">
                    <div class="w-12 h-12 relative flex items-center justify-center flex-shrink-0">
                        <div id="nav-seal" class="absolute inset-0 bg-white/10 rounded-lg flex items-center justify-center border border-white/20 transition-all duration-500 z-20">
                            <span class="text-xl font-black tracking-tighter text-white font-sans">DV</span>
                        </div>
                        <div id="nav-prism" class="absolute inset-0 transition-all duration-500 z-10" style="opacity:0; transform:scale(0);">
                            <img src="images/logo-prism-df2.png" style="width: 100%; height: 100%; object-fit: contain;">
                        </div>
                    </div>
                    <div class="flex flex-col leading-none pl-1">
                        <span class="text-2xl font-black tracking-widest uppercase italic text-white">Deep<span class="text-gray-400">Vision</span></span>
                        <span id="nav-slogan" class="text-[9px] uppercase tracking-[0.3em] text-gray-500 font-bold transition-all duration-500" style="opacity:0;">Пречупваме ежедневието</span>
                    </div>
                </a>

                <div class="flex items-center space-x-10">
                    <a href="index.html" class="hover:text-blue-400 font-bold uppercase text-xs tracking-[0.2em] transition text-white">Начало</a>
                    <a href="custom.html" class="hover:text-blue-400 font-bold uppercase text-xs tracking-[0.2em] transition text-white">Твоят Избор</a>
                    <div class="relative group">
                        <button class="flex items-center hover:text-blue-400 font-bold uppercase text-xs tracking-[0.2em] transition text-white">
                            Галерия <i class="fas fa-chevron-down ml-2 text-[8px]"></i>
                        </button>
                        <div class="absolute hidden group-hover:block right-0 pt-4 w-56">
                            <div class="bg-[#151515] text-white py-3 rounded-xl shadow-2xl border border-white/10 backdrop-blur-xl">
                                ${categoryLinks}
                                <div class="border-t border-white/5 my-2"></div>
                                <a href="javascript:void(0)" onclick="forceScroll(event)" class="block px-6 py-2 hover:bg-white/5 transition font-bold text-blue-400">Всички</a>
                            </div>
                        </div>
                    </div>
                    <a href="cart.html" class="relative bg-white/5 p-3 rounded-xl hover:bg-white/10 transition-all border border-white/10 text-white group">
                        <i class="fas fa-shopping-bag text-lg group-hover:scale-110 transition-transform"></i>
                        <span id="cart-count" class="absolute -top-1 -right-1 bg-white text-black text-[9px] rounded-full w-5 h-5 flex items-center justify-center font-black shadow-lg" style="display: none;">0</span>
                    </a>
                </div>
            </div>
        </nav>`;

    // АНИМАЦИИ (преместени тук за прегледност)
    setupNavAnimations();
    updateCartCount();
});

function setupNavAnimations() {
    const seal = document.getElementById('nav-seal');
    const prism = document.getElementById('nav-prism');
    const slogan = document.getElementById('nav-slogan');

    // Дефинираме isIndex директно тук, за да сме сигурни, че съществува
    const isIndex = window.location.pathname.endsWith('index.html') ||
                    window.location.pathname === '/' ||
                    window.location.pathname.endsWith('/');

    if (!seal || !prism || !slogan) return;

    if (!isIndex) {
        // Логика за страници, различни от началната
        seal.style.opacity = '0';
        seal.style.transform = 'scale(0.5) rotate(-90deg)';
        prism.style.opacity = '1';
        prism.style.transform = 'scale(2.4) rotate(0deg)';
        slogan.style.opacity = '1';
        slogan.style.transform = 'translateY(0)';
    } else {
        // Логика за началната страница при скрол
        window.addEventListener('scroll', function() {
            if (window.scrollY > 400) {
                seal.style.opacity = '0';
                seal.style.transform = 'scale(0.5) rotate(-90deg)';
                prism.style.opacity = '1';
                prism.style.transform = 'scale(2.4) rotate(0deg)';
                slogan.style.opacity = '1';
                slogan.style.transform = 'translateY(0)';
            } else {
                seal.style.opacity = '1';
                seal.style.transform = 'scale(1) rotate(0deg)';
                prism.style.opacity = '0';
                prism.style.transform = 'scale(0) rotate(90deg)';
                slogan.style.opacity = '0';
                slogan.style.transform = 'translateY(-5px)';
            }
        });
    }
}