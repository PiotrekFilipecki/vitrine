import { photograph } from '../examples/static/frost.js';
import { DAY, STOPS } from '../examples/static/wishlist-time.js';

const $ = (selector) => document.querySelector(selector);
const day = $('#day');
const date = $('#date');
const image = $('#image');
const sample = image.firstElementChild;
const play = $('#play');
const compare = $('#compare');
const file = $('#file');
const message = $('#message');
const duration = STOPS.at(-1);
const today = () => {
  // Date inputs store UTC day numbers. Use local calendar fields to avoid DST and midnight shifts.
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
};
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
const format = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});
// The last week is where the sneaker's laces first show through.
let launch = today() + 5 * DAY;
let photo;
let objectURL;
let animation;
let request = 0;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
day.max = String(duration);
date.min = iso(today());
date.max = '9999-12-31'; // Keep input and preview in the four-digit ISO year range.
date.value = iso(launch);

function paint(left) {
  photo.paint(compare.ariaPressed === 'true' ? 0 : left);
  const remaining = Math.ceil(left);
  const time = launch - remaining * DAY;
  const label = remaining === 0 ? 'Release day' : remaining === 1 ? '1 day left' : remaining + ' days left';
  day.value = String(duration - remaining);
  day.style.setProperty('--pos', (100 * day.valueAsNumber) / duration + '%');
  day.setAttribute('aria-valuetext', format.format(time) + ', ' + label);
  $('time').dateTime = iso(time);
  $('time').textContent = format.format(time);
  $('#remaining').textContent = label;
}
function stop() {
  cancelAnimationFrame(animation);
  animation = undefined;
  play.setAttribute('aria-label', 'Play reveal');
  play.querySelector('path').setAttribute('d', 'M5 2 18 10 5 18Z');
}
function seek(left) {
  stop();
  compare.ariaPressed = 'false';
  paint(left);
}
function atDate() {
  seek(Math.min(duration, Math.max(0, (launch - today()) / DAY)));
}
function setPhoto(src, size) {
  const next = photograph(size ?? sample, src, true);
  next.box.firstElementChild.alt = size ? 'Your product photo' : sample.alt;
  if (size) {
    next.box.classList.add('custom');
    next.box.style.setProperty('--ratio', String(size.width / size.height));
  }
  photo = next;
  atDate();
  image.replaceChildren(photo.box);
  if (objectURL) URL.revokeObjectURL(objectURL);
  objectURL = size ? src : undefined;
  $('#reset').hidden = !size;
  $('.note').hidden = Boolean(size);
  $('#choose span').textContent = size ? 'Change photo' : 'Choose photo';
}

function updateDate() {
  date.min = iso(today());
  const valid = date.validity.valid && Number.isFinite(date.valueAsNumber);
  date.setAttribute('aria-invalid', String(!valid));
  $('#date-error').textContent = valid
    ? ''
    : 'Choose today or a future date. The last valid preview is still shown.';
  if (!valid) return;
  launch = date.valueAsNumber;
  atDate();
}
date.addEventListener('input', updateDate);
day.addEventListener('input', () => seek(duration - day.valueAsNumber));
$('#start').onclick = () => seek(duration);
$('#end').onclick = () => seek(0);
compare.onclick = () => {
  stop();
  compare.ariaPressed = String(compare.ariaPressed !== 'true');
  paint(duration - day.valueAsNumber);
};
play.onclick = () => {
  if (animation !== undefined) {
    stop();
    return;
  }
  const from = duration - day.valueAsNumber || duration;
  seek(from);
  if (reduced.matches) {
    seek(0);
    return;
  }
  play.setAttribute('aria-label', 'Pause reveal');
  play.querySelector('path').setAttribute('d', 'M4 3h4v14H4zM12 3h4v14h-4z');
  const start = performance.now();
  // Four seconds per pass. Slow down near launch so the final details remain visible.
  function tick(now) {
    const progress = Math.max(0, Math.min(1, (now - start) / 4000));
    paint(from * (1 - progress) ** 2);
    if (progress < 1) animation = requestAnimationFrame(tick);
    else stop();
  }
  animation = requestAnimationFrame(tick);
};
reduced.onchange = stop;

// Re-encode to a local, bounded bitmap. Ignore metadata, animation and untrusted file names.
async function bitmap(file) {
  const source = URL.createObjectURL(file);
  const img = new Image();
  try {
    img.src = source;
    await img.decode();
    // Match the resolution of the full-size Store fixtures, even for large phone photos.
    const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = getComputedStyle(document.body).backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve));
    if (!blob) throw new Error('Empty image');
    return { blob, width: canvas.width, height: canvas.height };
  } finally {
    URL.revokeObjectURL(source);
  }
}

async function load(files) {
  const id = ++request;
  // Bound compressed input to a 20 MiB phone photo before starting a decode.
  if (
    files.length !== 1 ||
    !['image/jpeg', 'image/webp', 'image/png'].includes(files[0].type) ||
    files[0].size > 20 * 1024 * 1024
  ) {
    message.textContent = 'Choose one JPG, PNG or WebP up to 20 MB.';
    return;
  }
  message.textContent = 'Preparing preview…';
  try {
    const { blob, ...size } = await bitmap(files[0]);
    if (id !== request) return;
    setPhoto(URL.createObjectURL(blob), size);
    message.textContent = 'Photo ready. Drag the timeline.';
  } catch {
    if (id === request) message.textContent = 'Couldn’t open this photo. Try a different JPG, PNG or WebP.';
  }
}
$('#choose').onclick = () => file.click();
file.onchange = () => {
  if (file.files.length) load(Array.from(file.files));
  file.value = '';
};
$('#reset').onclick = () => {
  ++request;
  setPhoto(sample.src);
  message.textContent = '';
  $('#choose').focus();
};
const drop = $('.drop');
document.addEventListener('dragover', (e) => {
  if (!e.dataTransfer.types.includes('Files')) return;
  e.preventDefault();
  drop.hidden = false;
});
document.addEventListener('dragleave', (e) => {
  if (!e.relatedTarget) drop.hidden = true;
});
document.addEventListener('drop', (e) => {
  drop.hidden = true;
  if (!e.dataTransfer.types.includes('Files')) return;
  e.preventDefault();
  load(Array.from(e.dataTransfer.files));
});

setPhoto(sample.src);
for (const el of document.querySelectorAll('.settings,.tag,.timeline,#compare')) el.hidden = false;
// CSS keeps the preview usable if WebGL or the module is unavailable.
import('../packages/element/dist/index.js').catch(() => {
  message.textContent = 'Showing a simplified glass preview.';
});

// A normal link still opens the MP4 without JS. README deep links open paused.
const film = $('#how-it-works');
const video = film.querySelector('video');
const watch = $('#watch');
function showFilm() {
  if (film.open) return;
  film.showModal();
  if (video.readyState === 0) video.load();
}
watch.onclick = (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  showFilm();
  video.play().catch(() => {
    /* Native controls and the MP4 link remain available if playback is blocked. */
  });
};
film.addEventListener('close', () => {
  video.pause();
  if (location.hash === '#how-it-works') {
    history.replaceState(null, '', location.pathname + location.search);
  }
  // WebKit does not always focus a link activated with a pointer before showModal.
  watch.focus({ preventScroll: true });
});
function followFilmLink() {
  if (location.hash === '#how-it-works') showFilm();
  else if (film.open) film.close();
}
window.addEventListener('hashchange', followFilmLink);
followFilmLink();
