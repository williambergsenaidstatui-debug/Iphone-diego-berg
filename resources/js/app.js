
import AOS from 'aos';
import { gsap } from 'gsap';
import 'flowbite';
import Alpine from 'alpinejs';
import $ from 'jquery';

window.$ = $;
window.jQuery = $;
window.Alpine = Alpine;
window.gsap = gsap;

AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
});

Alpine.start();
