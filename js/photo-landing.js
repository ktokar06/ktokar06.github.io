const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = matchMedia('(hover: hover) and (pointer: fine) and (min-width:768px)');
const loader = document.querySelector('.page-loader');
const main = document.querySelector('main');
let ready = false;
let lenis = null;
html.classList.add('photo-motion');
if (!location.hash) window.scrollTo(0, 0);

function unlock() {
	['position', 'overflow', 'height'].forEach((property) => html.style.removeProperty(property));
	lenis?.start();
}
function finishIntro() {
	if (ready) return;
	ready = true;
	loader?.remove();
	main.inert = false;
	unlock();
	html.classList.add('photo-ready');
}
setTimeout(finishIntro, 3200);
if (reduced.matches) finishIntro();
else {
	main.inert = true;
	Object.assign(html.style, { position: 'relative', overflow: 'hidden', height: '100%' });
	const start = performance.now();
	function count(now) {
		if (ready) return;
		const t = Math.min(1, (now - start) / 1300);
		const progress = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
		loader.querySelector('.page-loader__fill').style.transform = `scaleX(${progress})`;
		loader.querySelector('output').textContent = String(Math.round(progress * 100)).padStart(
			3,
			'0',
		);
		if (t < 1) requestAnimationFrame(count);
		else {
			loader.classList.add('exiting');
			setTimeout(finishIntro, 700);
		}
	}
	requestAnimationFrame(count);
}

import('lenis')
	.then(({ default: Lenis }) => {
		if (reduced.matches) return;
		lenis = new Lenis({ smoothWheel: true, syncTouch: false, autoRaf: true });
		if (!ready) lenis.stop();
	})
	.catch(() => {});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
	link.addEventListener('click', (event) => {
		const target = document.getElementById(link.hash.slice(1));
		if (!target) return;
		event.preventDefault();
		history.replaceState(null, '', link.hash);
		if (lenis && !reduced.matches) lenis.scrollTo(target, { offset: -24 });
		else target.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' });
		target.setAttribute('tabindex', '-1');
		target.focus({ preventScroll: true });
	});
});

const translate = () => {
	const english = html.lang === 'en';
	document.querySelectorAll('[data-photo-ru]').forEach((element) => {
		element.textContent = element.dataset[english ? 'photoEn' : 'photoRu'];
	});
};
new MutationObserver(translate).observe(html, { attributes: true, attributeFilter: ['lang'] });
translate();
function updateClock() {
	const now = new Date();
	document.querySelector('[data-photo-clock]').textContent =
		`${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')}${now.getHours() < 12 ? 'am' : 'pm'}`;
}
updateClock();
setInterval(updateClock, 1000);

const canvas = document.querySelector('#liquid');
const context = canvas.getContext('2d');
const cover = document.createElement('canvas');
const brush = document.createElement('canvas');
const coverContext = cover.getContext('2d');
const brushContext = brush.getContext('2d');
const image = new Image();
let dpr = 1,
	radius = 143,
	diameter = 286,
	points = [],
	last = null,
	idle = 121,
	frame = null;

function measure() {
	if (!context || !image.naturalWidth || !pointer.matches || reduced.matches) return;
	const rect = canvas.getBoundingClientRect();
	if (!rect.width || !rect.height) return;
	dpr = Math.min(devicePixelRatio, 2);
	canvas.width = cover.width = Math.round(rect.width * dpr);
	canvas.height = cover.height = Math.round(rect.height * dpr);
	radius = 143 * dpr;
	diameter = Math.ceil(radius * 2);
	brush.width = brush.height = diameter;
	const scale = Math.max(cover.width / image.naturalWidth, cover.height / image.naturalHeight);
	const width = image.naturalWidth * scale,
		height = image.naturalHeight * scale;
	coverContext.drawImage(
		image,
		(cover.width - width) / 2,
		(cover.height - height) / 2,
		width,
		height,
	);
	points = [];
	last = null;
	idle = 121;
}
function stamp(x, y) {
	const c = diameter / 2;
	brushContext.clearRect(0, 0, diameter, diameter);
	brushContext.globalCompositeOperation = 'source-over';
	const gradient = brushContext.createRadialGradient(c, c, 0, c, c, c);
	gradient.addColorStop(0, 'rgba(255,255,255,1)');
	gradient.addColorStop(0.55, 'rgba(255,255,255,.82)');
	gradient.addColorStop(1, 'rgba(255,255,255,0)');
	brushContext.fillStyle = gradient;
	brushContext.fillRect(0, 0, diameter, diameter);
	brushContext.globalCompositeOperation = 'source-in';
	brushContext.drawImage(cover, x - c, y - c, diameter, diameter, 0, 0, diameter, diameter);
	context.globalCompositeOperation = 'source-over';
	context.drawImage(brush, x - c, y - c);
}
function draw() {
	frame = null;
	if (reduced.matches || !pointer.matches) return;
	const drawing = points.length > 0;
	idle = drawing ? 0 : idle + 1;
	if (idle > 120) return;
	context.globalCompositeOperation = 'destination-out';
	context.fillStyle = `rgba(0,0,0,${drawing ? 0.016 : Math.min(0.016 + idle * 0.004, 0.5)})`;
	context.fillRect(0, 0, canvas.width, canvas.height);
	points.forEach((point) => stamp(point.x, point.y));
	points = [];
	if (idle === 120) context.clearRect(0, 0, canvas.width, canvas.height);
	else frame = requestAnimationFrame(draw);
}
image.onload = measure;
image.src = 'assets/profile/avatar-2.webp';
new ResizeObserver(measure).observe(canvas.parentElement);
addEventListener(
	'pointermove',
	(event) => {
		if (!ready || !context || !image.naturalWidth || reduced.matches || !pointer.matches)
			return;
		const rect = canvas.getBoundingClientRect();
		const x = (event.clientX - rect.left) * dpr,
			y = (event.clientY - rect.top) * dpr;
		if (x < -radius || x > canvas.width + radius || y < -radius || y > canvas.height + radius) {
			last = null;
			return;
		}
		if (last) {
			const dx = x - last.x,
				dy = y - last.y;
			const n = Math.min(Math.ceil(Math.hypot(dx, dy) / Math.max(radius * 0.3, 1)), 60);
			for (let i = 1; i <= n; i++)
				points.push({ x: last.x + (dx * i) / n, y: last.y + (dy * i) / n });
		} else points.push({ x, y });
		last = { x, y };
		if (points.length > 180) points = points.slice(-180);
		if (frame === null) frame = requestAnimationFrame(draw);
	},
	{ passive: true },
);
addEventListener('pointerout', (event) => {
	if (!event.relatedTarget) last = null;
});
reduced.addEventListener('change', () => {
	if (reduced.matches) {
		finishIntro();
		lenis?.destroy();
		lenis = null;
		context?.clearRect(0, 0, canvas.width, canvas.height);
	} else measure();
});
pointer.addEventListener('change', measure);