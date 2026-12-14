/* Entry point. Each feature lives in its own module. */
import { initNav } from './nav.js';
import { initReveal } from './reveal.js';
import { initLightbox } from './lightbox.js';
import { initFilters } from './filters.js';
import { initCopy } from './copy.js';
import { initTheme } from './theme.js';

initNav();
initReveal();
initLightbox();
initFilters();
initCopy();
initTheme();
