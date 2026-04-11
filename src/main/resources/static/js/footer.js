document.addEventListener("DOMContentLoaded", function() {
    //стиловете
    const footerStyle = `
    <style>
        footer a {
            font-weight: 500 !important;
            letter-spacing: 0.025em !important;
            text-decoration: none;
        }
        .fa-truck-glow {
            filter: drop-shadow(0 0 5px rgba(96, 165, 250, 0.5));
            color: #60a5fa !important;
        }
    </style>
    `;
    document.head.insertAdjacentHTML('beforeend', footerStyle);

    const footerHTML = `
    <footer class="relative bg-[#050505] border-t border-white/5 pt-20 pb-10 overflow-hidden">
        <div class="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>

        <div class="max-w-[1800px] mx-auto px-6 relative z-10">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 xl:gap-24 mb-16">

                <div class="space-y-6">
                    <div class="flex items-center gap-4">
                        <div id="footer-seal" class="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center border border-white/20 flex-shrink-0">
                            <span class="text-xl font-black tracking-tighter text-white font-sans">DV</span>
                        </div>
                        <div class="flex flex-col leading-tight border-l border-white/10 pl-4">
                            <span class="text-[10px] uppercase tracking-[0.3em] text-blue-500 font-black">Design Studio</span>
                            <span class="text-[9px] font-mono text-gray-500 tracking-widest mt-1">42.6977° N, 23.3219° E</span>
                        </div>
                    </div>
                    <p class="text-gray-500 text-sm leading-relaxed max-w-[280px]">
                        Пречупваме границите на реалността чрез висококачествено изкуство и иновативен дизайн. Всеки детайл е от значение.
                    </p>
                </div>

                <div>
                    <h4 class="text-white font-bold uppercase tracking-widest text-[10px] mb-8 italic text-blue-400">Навигация</h4>
                    <ul class="space-y-4">
                        <li><a href="index.html" class="text-gray-500 hover:text-white transition-colors text-sm">Начало</a></li>
                        <li><a href="javascript:void(0)" onclick="if(window.filterAndScroll) { filterAndScroll('all') } else { window.location.href='index.html?category=all' }" class="text-gray-500 hover:text-white transition-colors text-sm">Галерия</a></li>
                        <li><a href="about.html" class="text-gray-500 hover:text-white transition-colors text-sm">За нас</a></li>
                        <li><a href="contact.html" class="text-gray-500 hover:text-white transition-colors text-sm">Контакти</a></li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-white font-bold uppercase tracking-widest text-[10px] mb-8 italic text-blue-400">Правна информация</h4>
                    <ul class="space-y-4">
                        <li><a href="terms.html" class="text-gray-500 hover:text-white transition-colors text-sm">Общи условия</a></li>
                        <li><a href="privacy.html" class="text-gray-500 hover:text-white transition-colors text-sm">Поверителност</a></li>
                        <li><a href="refunds.html" class="text-gray-500 hover:text-white transition-colors text-sm">Доставка и връщане</a></li>
                    </ul>
                </div>

                <div>
                    <h4 class="text-white font-bold uppercase tracking-widest text-[10px] mb-8 italic text-blue-400">Последвай ни</h4>
                    <p class="text-gray-500 text-sm mb-6">Стани част от нашата общност и следи най-новите ни проекти.</p>
                    <div class="flex gap-4">
                        <a href="#" class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400/50 transition-all hover:scale-110"><i class="fab fa-instagram"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400/50 transition-all hover:scale-110"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-400/50 transition-all hover:scale-110"><i class="fab fa-tiktok"></i></a>
                    </div>
                </div>
            </div>

            <div class="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                <p class="text-gray-600 text-[9px] uppercase tracking-[0.2em] font-bold">
                    &copy; 2026 DEEPVISION ACRYLIC ART. Всички права запазени.
                </p>
                <div class="flex flex flex-wrap items-center gap-8">
                    <div class="group relative grayscale opacity-40 hover:opacity-100 transition-all duration-500">
                        <i class="fab fa-cc-visa text-2xl text-white"></i>
                    </div>
                    <div class="group relative grayscale opacity-40 hover:opacity-100 transition-all duration-500">
                        <i class="fab fa-cc-mastercard text-2xl text-white"></i>
                    </div>
                    <div class="group relative opacity-90 hover:opacity-100 transition-all duration-500">
                        <i class="fas fa-truck text-2xl text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]"></i>
                        <span class="absolute -top-8 left-1/2 -translate-x-1/2 text-[8px] bg-blue-500/20 text-blue-300 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity font-bold">EXPRESS</span>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    `;
    document.body.insertAdjacentHTML('beforeend', footerHTML);
});