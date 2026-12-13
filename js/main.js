/* Entry point. Each feature lives in its own module. */
import { initNav } from './nav.js';
import { initReveal } from './reveal.js';
import { initLightbox } from './lightbox.js';

initNav();
initReveal();
initLightbox();
