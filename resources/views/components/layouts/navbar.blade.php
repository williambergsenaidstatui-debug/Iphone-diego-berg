<nav class="biscolim-nav" aria-label="Navegação principal" x-data="{ open: false }">
    <div class="biscolim-nav__honey biscolim-nav__honey--left" aria-hidden="true">
        <img src="{{ asset('nav.avif') }}" alt="">
    </div>
    <div class="biscolim-nav__honey biscolim-nav__honey--right" aria-hidden="true">
        <img src="{{ asset('nav2.avif') }}" alt="">
    </div>

    <div class="biscolim-nav__inner">
        <a class="biscolim-nav__brand" href="{{ route('inicio') }}" aria-label="Biscolim - Início">
            <img src="{{ asset('logo.nav.png') }}" alt="Biscolim">
        </a>

        <div class="biscolim-nav__links">
            {{ $slot }}
        </div>

        <button class="biscolim-nav__toggle" type="button" @click="open = !open" :aria-expanded="open.toString()" aria-controls="biscolim-mobile-menu">
            <span class="sr-only">Abrir menu</span>
            <span :class="{ 'biscolim-nav__toggle-line--top': open }"></span>
            <span :class="{ 'biscolim-nav__toggle-line--middle': open }"></span>
            <span :class="{ 'biscolim-nav__toggle-line--bottom': open }"></span>
        </button>
    </div>

    <div id="biscolim-mobile-menu" class="biscolim-nav__mobile" x-cloak x-show="open" x-transition:enter="biscolim-menu-enter" x-transition:enter-start="biscolim-menu-enter-start" x-transition:enter-end="biscolim-menu-enter-end" x-transition:leave="biscolim-menu-leave" x-transition:leave-start="biscolim-menu-leave-start" x-transition:leave-end="biscolim-menu-leave-end">
        {{ $slot }}
    </div>
</nav>

<style>
    .biscolim-nav {
        --cocoa: #41170c;
        --cocoa-deep: #260b06;
        --caramel: #f1bc32;
        --cream: #fff6dc;
        position: relative;
        z-index: 40;
        isolation: isolate;
        min-height: 80px;
        overflow: hidden;

        background:
            radial-gradient(circle at 17% -130%, rgba(255, 230, 121, .4), transparent 37%),
            radial-gradient(circle at 83% -80%, rgba(148, 47, 15, .62), transparent 34%),
            linear-gradient(106deg, var(--cocoa-deep) 0%, var(--cocoa) 48%, #6d250e 100%);
        box-shadow: 0 8px 24px rgba(49, 13, 4, .22);
    }

    .biscolim-nav__inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: min(1180px, calc(100% - 3rem));
        min-height: 77px;
        margin: 0 auto;
        gap: 2rem;
    }

    .biscolim-nav__brand { display: inline-flex; flex: 0 0 auto; align-items: center; }
    .biscolim-nav__brand img { width: clamp(126px, 11vw, 164px); height: auto; filter: drop-shadow(0 5px 2px rgba(0, 0, 0, .22)); transition: transform .35s ease, filter .35s ease; }
    .biscolim-nav__brand:hover img { filter: drop-shadow(0 8px 4px rgba(0, 0, 0, .28)); transform: rotate(-2deg) scale(1.04); }

    .biscolim-nav__links { display: flex; align-items: center; justify-content: flex-end; gap: .42rem; }
    .biscolim-nav__links a, .biscolim-nav__mobile a {
        color: var(--cream) !important;
        border: 1px solid transparent;
        border-radius: 999px;
        padding: .62rem 1rem;
        font-size: .88rem;
        font-weight: 700;
        letter-spacing: .015em;
        text-decoration: none;
        text-shadow: 0 1px 1px rgba(25, 5, 1, .4);
        transition: color .25s ease, background .25s ease, border-color .25s ease, transform .25s ease, box-shadow .25s ease;
    }
    .biscolim-nav__links a:hover, .biscolim-nav__mobile a:hover { color: #fff !important; border-color: rgba(255, 229, 150, .36); background: rgba(255, 224, 118, .13); transform: translateY(-2px); }
    .biscolim-nav__links a:last-child, .biscolim-nav__mobile a:last-child { color: #4a1707 !important; border-color: #ffdc68; background: linear-gradient(135deg, #ffdd5c, #e69d1e); box-shadow: inset 0 1px 0 rgba(255,255,255,.52), 0 5px 13px rgba(15, 3, 0, .27); text-shadow: none; }
    .biscolim-nav__links a:last-child:hover, .biscolim-nav__mobile a:last-child:hover { background: linear-gradient(135deg, #ffe782, #f2ac28); transform: translateY(-3px); }

    .biscolim-nav__honey { position: absolute; z-index: -1; pointer-events: none; opacity: .34; mix-blend-mode: screen; }
    .biscolim-nav__honey img { display: block; width: 100%; height: 100%; object-fit: contain; }
    .biscolim-nav__honey--left { bottom: -30px; left: -45px; width: 205px; height: 132px; transform: rotate(-12deg); }
    .biscolim-nav__honey--right { top: -48px; right: -24px; width: 230px; height: 155px; transform: rotate(11deg); }

    .biscolim-nav__toggle { display: none; width: 46px; height: 42px; padding: 9px; border: 1px solid rgba(255, 226, 131, .35); border-radius: 12px; background: rgba(255, 237, 181, .08); }
    .biscolim-nav__toggle span:not(.sr-only) { display: block; width: 100%; height: 2px; margin: 5px 0; border-radius: 99px; background: #ffe486; transition: transform .25s ease, opacity .2s ease; }
    .biscolim-nav__toggle-line--top { transform: translateY(7px) rotate(45deg); }
    .biscolim-nav__toggle-line--middle { opacity: 0; }
    .biscolim-nav__toggle-line--bottom { transform: translateY(-7px) rotate(-45deg); }
    .biscolim-nav__mobile { display: none; }
    .biscolim-menu-enter, .biscolim-menu-leave { transition: opacity .2s ease, transform .2s ease; }
    .biscolim-menu-enter-start, .biscolim-menu-leave-end { opacity: 0; transform: translateY(-10px); }
    .biscolim-menu-enter-end, .biscolim-menu-leave-start { opacity: 1; transform: translateY(0); }

    @media (max-width: 720px) {
        .biscolim-nav { min-height: 68px; }
        .biscolim-nav__inner { width: min(100% - 2rem, 1180px); min-height: 65px; }
        .biscolim-nav__brand img { width: 124px; }
        .biscolim-nav__links { display: none; }
        .biscolim-nav__toggle { display: block; }
        .biscolim-nav__mobile { display: flex; position: relative; z-index: 2; flex-direction: column; gap: .3rem; margin: 0 1rem 1rem; padding: .55rem; border: 1px solid rgba(255, 223, 130, .2); border-radius: 17px; background: rgba(35, 7, 3, .62); box-shadow: inset 0 1px rgba(255,255,255,.06); backdrop-filter: blur(12px); }
        .biscolim-nav__mobile a { display: block; padding: .74rem .9rem; }
        .biscolim-nav__honey--left { left: -75px; width: 170px; }
        .biscolim-nav__honey--right { right: -100px; width: 200px; }
    }

    @media (prefers-reduced-motion: reduce) { .biscolim-nav *, .biscolim-nav *::before, .biscolim-nav *::after { transition-duration: .01ms !important; } }
</style>

<script>
    document.addEventListener('DOMContentLoaded', () => {
        if (!window.gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        window.gsap.from('.biscolim-nav__brand', { opacity: 0, x: -28, duration: .7, ease: 'power3.out' });
        window.gsap.from('.biscolim-nav__links > *', { opacity: 0, y: -12, duration: .45, stagger: .09, delay: .16, ease: 'power2.out' });
        window.gsap.to('.biscolim-nav__honey--left', { x: 13, y: -4, duration: 4.5, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        window.gsap.to('.biscolim-nav__honey--right', { x: -12, y: 5, duration: 5.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });
</script>
