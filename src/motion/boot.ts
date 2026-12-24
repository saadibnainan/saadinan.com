// One entry for every page. Each part checks for its own markup and returns quietly when absent.
import { themeToggle, navScroll, copyButtons } from './ui';
import { loops } from './video';
import { preview } from './preview';
import { reveal } from './reveal';
import { trace } from './trace';
import { topo } from './topo';
import { contactForm } from './form';
import { smooth } from './smooth';
import { magnetic } from './magnetic';
import { demo } from './demo';
import { avatar } from './avatar';
import { chip } from './chip';

themeToggle();
navScroll();
copyButtons();
reveal();
loops();
preview();
contactForm();
demo();
chip();
avatar();
smooth();
magnetic();
trace();
topo();
