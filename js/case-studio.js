const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.about-case > .about-case__container');
const header = document.querySelector('.original-case-header');
if (hero && header) hero.prepend(header);
const links = document.querySelector('.case-links');
const title = hero?.querySelector('.case-title');
if (links && title) title.append(links);
const covers = {
	'case-api.html': 'assets/api/test-api.png',
	'case-ssl.html': 'assets/ssl/CertificatesSSL.png',
	'case-uav.html': 'assets/uav/screens/uav-home.png',
	'case-antifraud.html': 'assets/antifraud/cover.jpg',
	'case-go-history.html': 'assets/go-history/demo-poster.jpg',
};
const file = location.pathname.split('/').pop();
const visual = document.createElement('div');
visual.className = 'studio-cover';
if (covers[file]) {
	const image = new Image();
	image.src = covers[file];
	image.alt = document.querySelector('h1').textContent.trim();
	image.fetchPriority = 'high';
	visual.append(image);
} else {
	const code = document.createElement('pre');
	code.textContent =
		'testng.xml\n\n<suite name="Atlas MCHS Tests"\n       parallel="tests">\n\n  <test name="Chrome Tests" />\n  <test name="Firefox Tests" />\n\n</suite>';
	visual.append(code);
}
hero?.append(visual);
document.querySelector('.back-link')?.setAttribute('href', 'index.html#projects');

let lenis;
import('https://unpkg.com/lenis@1.3.23/dist/lenis.mjs')
	.then(({ default: Lenis }) => {
		if (!reduced.matches)
			lenis = new Lenis({
				smoothWheel: true,
				syncTouch: false,
				autoRaf: true,
				anchors: true,
			});
	})
	.catch(() => {});
const animations = [];
if (!reduced.matches)
	[document.querySelector('.case-title'), visual].forEach((element, index) => {
		if (element)
			animations.push(
				element.animate(
					[
						{ opacity: 0, transform: 'translateY(24px)' },
						{ opacity: 1, transform: 'translateY(0)' },
					],
					{
						duration: 800,
						delay: index * 120,
						easing: 'cubic-bezier(.16,1,.3,1)',
						fill: 'backwards',
					},
				),
			);
	});
reduced.addEventListener('change', () => {
	if (reduced.matches) {
		lenis?.destroy();
		animations.forEach((animation) => animation.finish());
	}
});