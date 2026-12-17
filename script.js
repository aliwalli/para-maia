
'use strict';

// Elementos principales

const $ = id => document.getElementById(id);

const scenes = ['welcome', 'letter', 'garden'];

const envelope = $('open-letter');
const garden = $('garden-card');
const plant = $('plant');
const finalMessage = $('final-message');

const motion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

let planted = false;
let blooming = false;
let timers = [];


// Administrar temporizadores

function later(fn, ms) {

  timers.push(
    setTimeout(fn, motion.matches ? 30 : ms)
  );

}

function clearTimers() {

  timers.forEach(clearTimeout);
  timers = [];

}


// Cambiar de pantalla

function showScene(name, focusId) {

  scenes.forEach(id => {
    $(id).hidden = id !== name;
  });

  window.scrollTo(0, 0);

  if (focusId) {
    $(focusId).focus({
      preventScroll: true
    });
  }

}


// Reiniciar el jardín

function resetGarden() {

  clearTimers();

  planted = false;
  blooming = false;

  garden.classList.remove('growing', 'bloomed');

  $('garden').setAttribute(
    'aria-labelledby',
    'garden-title'
  );

  finalMessage.hidden = true;

  $('growth-status').textContent = '';

  $('particles').replaceChildren();

  plant.disabled = false;

  plant.setAttribute(
    'aria-label',
    'Plantar la semilla'
  );

}


// Crear pétalos flotantes

function scatterPetals() {

  if (motion.matches) return;

  const container = $('particles');

  container.replaceChildren();

  for (let i = 0; i < 12; i++) {

    const petal = document.createElement('span');

    const angle = i * Math.PI / 6;
    const distance = 55 + Math.random() * 105;

    petal.className = 'particle';

    petal.style.setProperty(
      '--x',
      Math.cos(angle) * distance + 'px'
    );

    petal.style.setProperty(
      '--y',
      Math.sin(angle) * distance + 65 + 'px'
    );

    petal.style.setProperty(
      '--r',
      Math.random() * 240 - 120 + 'deg'
    );

    container.appendChild(petal);

  }

  later(() => {
    container.replaceChildren();
  }, 1750);

}


// 1. Abrir el sobre

envelope.addEventListener('click', () => {

  envelope.disabled = true;

  $('welcome').classList.add('opening');

  later(() => {

    $('welcome').classList.add('departing');

  }, 1320);

  later(() => {

    showScene('letter', 'letter-title');

  }, 1770);

});


// 2. Entrar al jardín

$('to-garden').addEventListener('click', () => {

  resetGarden();

  showScene('garden', 'garden-title');

});


// 3. Plantar y hacer crecer la flor

plant.addEventListener('click', () => {

  // Evita activar la animación varias veces.

  if (blooming) return;


  // Una vez florecida, permite lanzar pétalos.

  if (planted) {

    scatterPetals();

    return;

  }


  blooming = true;
  plant.disabled = true;

  garden.classList.add('growing');

  $('growth-status').textContent =
    'Todo tiene su tiempo…';


  // Mensaje durante el crecimiento.

  later(() => {

    $('growth-status').textContent =
      'Y cada paso te hace crecer.';

  }, 2100);


  // Mostrar la flor y el mensaje final.

  later(() => {

    blooming = false;
    planted = true;

    garden.classList.add('bloomed');

    $('garden').setAttribute(
      'aria-labelledby',
      'final-title'
    );

    finalMessage.hidden = false;

    plant.disabled = false;

    plant.setAttribute(
      'aria-label',
      'Toca la flor para soltar pétalos'
    );

    $('growth-status').textContent = '';

    $('final-title').focus({
      preventScroll: true
    });

    scatterPetals();

  }, 4800);

});


// 4. Volver a leer la carta

$('read-again').addEventListener('click', () => {

  resetGarden();

  showScene('letter', 'letter-title');

});


// 5. Reiniciar toda la experiencia

$('restart').addEventListener('click', () => {

  resetGarden();

  $('welcome').classList.remove(
    'opening',
    'departing'
  );

  envelope.disabled = false;

  showScene('welcome', 'open-letter');

});