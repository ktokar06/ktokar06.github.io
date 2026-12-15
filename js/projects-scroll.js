document.addEventListener('DOMContentLoaded', () => {
	const rail = document.querySelector('.project-rail');
	if (!rail) return;
	const prev = document.querySelector('.projects-nav__btn--prev');
	const next = document.querySelector('.projects-nav__btn--next');
	const reduced = matchMedia('(prefers-reduced-motion: reduce)');
	const max = () => Math.max(0, rail.scrollWidth - rail.clientWidth);
	const clamp = (value) => Math.max(0, Math.min(max(), value));
	let frame = null,
		target = 0,
		position = 0,
		velocity = 0,
		lastTime = 0;
	let dragging = false,
		moved = false,
		startX = 0,
		startScroll = 0,
		pointerID = null;

	function updateButtons() {
		if (prev) prev.disabled = rail.scrollLeft <= 2;
		if (next) next.disabled = rail.scrollLeft >= max() - 2;
	}
	function cancel() {
		cancelAnimationFrame(frame);
		frame = null;
		velocity = 0;
		rail.classList.remove('is-animating');
	}
	function tick(now) {
		const dt = Math.min((now - lastTime) / 1000, 0.032);
		lastTime = now;
		const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
		const step = dt / steps;
		for (let i = 0; i < steps; i++) {
			velocity += (180 * (target - position) - 26 * velocity) * step;
			position = clamp(position + velocity * step);
		}
		rail.scrollLeft = position;
		if (Math.abs(target - position) < 0.5 && Math.abs(velocity) < 0.5) {
			rail.scrollLeft = target;
			cancel();
			updateButtons();
		} else frame = requestAnimationFrame(tick);
	}
	function animateTo(value) {
		target = clamp(value);
		if (reduced.matches) {
			cancel();
			rail.scrollLeft = target;
			updateButtons();
			return;
		}
		if (frame !== null) return;
		position = rail.scrollLeft;
		lastTime = performance.now();
		rail.classList.add('is-animating');
		frame = requestAnimationFrame(tick);
	}
	function positions() {
		const base = rail.getBoundingClientRect().left - rail.scrollLeft;
		return [
			...new Set(
				[...rail.children].map((card) =>
					clamp(Math.round(card.getBoundingClientRect().left - base)),
				),
			),
		];
	}
	function go(direction) {
		const current = frame !== null ? target : rail.scrollLeft;
		const edges = positions();
		animateTo(
			direction > 0
				? (edges.find((x) => x > current + 4) ?? max())
				: ([...edges].reverse().find((x) => x < current - 4) ?? 0),
		);
	}
	prev?.addEventListener('click', () => go(-1));
	next?.addEventListener('click', () => go(1));
	rail.addEventListener('scroll', updateButtons, { passive: true });

	rail.addEventListener(
		'wheel',
		(event) => {
			if (
				event.ctrlKey ||
				(!event.shiftKey && Math.abs(event.deltaX) <= Math.abs(event.deltaY))
			)
				return;
			const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rail.clientWidth : 1;
			const delta = (event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX) * unit;
			const current = frame !== null ? target : rail.scrollLeft;
			if (!delta || clamp(current + delta) === current) return;
			event.preventDefault();
			event.stopPropagation();
			animateTo(current + delta);
		},
		{ passive: false },
	);

	rail.addEventListener('pointerdown', (event) => {
		cancel();
		moved = false;
		if (event.pointerType !== 'mouse' || event.button !== 0) return;
		dragging = true;
		pointerID = event.pointerId;
		startX = event.clientX;
		startScroll = rail.scrollLeft;
	});
	window.addEventListener('pointermove', (event) => {
		if (!dragging || event.pointerId !== pointerID) return;
		const delta = event.clientX - startX;
		if (!moved && Math.abs(delta) < 6) return;
		if (!moved) {
			moved = true;
			rail.setPointerCapture(pointerID);
			rail.classList.add('is-dragging');
		}
		rail.scrollLeft = clamp(startScroll - delta);
	});
	function stopDrag() {
		if (!dragging) return;
		dragging = false;
		if (moved) {
			const nearest = positions().reduce(
				(a, b) => (Math.abs(b - rail.scrollLeft) < Math.abs(a - rail.scrollLeft) ? b : a),
				0,
			);
			animateTo(nearest);
		}
		rail.classList.remove('is-dragging');
		if (rail.hasPointerCapture(pointerID)) rail.releasePointerCapture(pointerID);
	}
	window.addEventListener('pointerup', stopDrag);
	window.addEventListener('pointercancel', stopDrag);
	window.addEventListener('blur', stopDrag);
	rail.addEventListener(
		'click',
		(event) => {
			if (moved && event.detail !== 0) {
				event.preventDefault();
				event.stopPropagation();
				moved = false;
			}
		},
		true,
	);
	rail.addEventListener('dragstart', (event) => event.preventDefault());
	rail.addEventListener('keydown', () => cancel());
	window.addEventListener(
		'resize',
		() => {
			cancel();
			updateButtons();
		},
		{ passive: true },
	);
	reduced.addEventListener('change', () => {
		if (reduced.matches && frame !== null) {
			cancel();
			rail.scrollLeft = clamp(target);
			updateButtons();
		}
	});
	updateButtons();
});