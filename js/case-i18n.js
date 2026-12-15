document.addEventListener('DOMContentLoaded', async () => {
	const toggle = document.querySelector('[data-language-toggle]');
	if (!toggle) return;
	const label = toggle.querySelector('.js-ru-text') || toggle;

	const caseTexts = {
		ru: {
			title: 'SWAG OWNERS',
			subtitle: 'Антифрод-система',
			aboutTitle: 'О проекте',
			about: 'SWAG OWNERS - антифрод-система, которая оценивает риск телефонных вызовов по метаданным CDR без записи, прослушивания и расшифровки разговоров.',
			taskTitle: 'Задача',
			task: 'Отделить мошенническую активность от легитимных сценариев и дать оператору объяснимое решение с контролем ложных срабатываний.',
			resultsTitle: 'Результаты',
			result1: '1. Реализован скоринг риска вызова от 0 до 100',
			result2: '2. Добавлены очередь риска, история номера и граф связей',
			result3: '3. Реализованы SHAP-факторы и фиксация решения оператора',
			learnedTitle: 'Чему научился',
			learned:
				'Углубил работу с ML-пайплайном, объяснимостью прогнозов, историческими признаками и антифрод-сценариями.',
			techTitle: 'Технологии',
			scrollCue: 'Видео проекта',
			videoTitle: 'Видео работы проекта',
			presentationTitle: 'Презентация проекта',
			openPdf: 'Открыть PDF',
			devTitle: 'Работа над проектом<br /><em>продолжается</em>',
			devText:
				'Здесь появится подробный кейс после завершения разработки: описание задач, демонстрация workflow, результаты и видео работы проекта.',
			repoLink: 'Репозиторий на GitHub ↗',
			galleryCue: 'Интерфейс системы',
		},
		en: {
			title: 'SWAG OWNERS',
			subtitle: 'Anti-fraud system',
			aboutTitle: 'Project Overview',
			about: 'SWAG OWNERS is an anti-fraud system that scores the risk of phone calls using CDR metadata, without recording, listening to or transcribing conversations.',
			taskTitle: 'Objective',
			task: 'Separate fraudulent activity from legitimate scenarios and give the operator an explainable decision with control over false positives.',
			resultsTitle: 'Deliverables',
			result1: '1. Implemented call risk scoring from 0 to 100',
			result2: '2. Added a risk queue, number history and a relationship graph',
			result3: '3. Implemented SHAP factors and recording of the operator decision',
			learnedTitle: 'Key Learnings',
			learned:
				'Deepened my experience with ML pipelines, prediction explainability, historical features and anti-fraud scenarios.',
			techTitle: 'Technologies & Tools',
			scrollCue: 'Project video',
			videoTitle: 'Project demo video',
			presentationTitle: 'Project presentation',
			openPdf: 'Open PDF',
			devTitle: 'Work on the project<br /><em>is in progress</em>',
			devText:
				'A detailed case study will appear here once development is complete: objectives, a workflow demo, results and a project video.',
			repoLink: 'GitHub repository ↗',
			skipLink: 'Skip to content',
			downloadVideo: 'Download video',
			galleryCue: 'System interface',
			timelineTitle: 'Timeline',
			timelinePeriod: 'September 2026 - October 2026',
			timelineDuration: '3 weeks',
		},
	};

	const pageTexts = {
		'case-go-history': {
			title: 'GoHistory',
			subtitle: 'A history learning platform',
			about: 'GoHistory is a web application for teachers and students. It brings together a question bank, tests, learning games, study materials, essay topics and a gradebook.',
			task: 'Bring scattered learning tools into one workflow: a teacher prepares an assignment and shares it with a group, a student completes it, and the server saves answers and calculates the result.',
			timelinePeriod: 'October 2026 - November 2026',
			timelineDuration: '2 months',
			result1:
				'1. Built a Go and Gin backend, a React interface and a PostgreSQL database with three user roles',
			result2:
				'2. Combined tests and five learning games in one assignment builder: flashcards, matching pairs, date and event, chronology, and photo and event',
			result3:
				'3. Implemented answer saving, server-side deadlines, scoring and result review',
			result4: '4. Added groups, study materials, essay topic selection and a gradebook',
			result5:
				'5. Used JSONB snapshots and transactions to preserve published assignments and prevent duplicate attempts',
			result6:
				'6. Prepared Docker Compose deployment and Playwright checks for roles and learning scenarios',
			scrollCue: 'Project video',
			learned:
				'Gained experience with a layered Go backend, SQL transactions, server-side sessions and CSRF protection, and end-to-end testing of learning workflows.',
		},
	};
	pageTexts['case-mchs-atlas'] = {
		title: 'MCHS Atlas',
		subtitle: 'Atlas MCHS map automation',
		about: 'MCHS Atlas is a UI test suite for the Atlas MCHS web map. The checks cover map interactions, search, routes, layers and the context menu.',
		task: 'Automate user scenarios in Chrome and Firefox, run the tests in Docker and collect results in Allure.',
		timelinePeriod: 'April 2026 - May 2026',
		timelineDuration: '26 days',
		result1:
			'1. The code contains 13 test scenarios covering map loading, zooming and panning, events, a tourist route and date selection.',
		result2:
			'2. Added checks for address search, route building, theme switching and map basemap availability.',
		result3:
			'3. Implemented scenarios for importing a GeoJSON area, copying coordinates and searching by them.',
		result4:
			'4. Configured parallel TestNG suites for Chrome and Firefox, Allure steps and screenshots for failed and skipped tests.',
		approachTitle: 'Approach',
		approach:
			'Page Objects separate tests from UI interactions. Shared waits and configuration live in utilities; RemoteWebDriver connects to browsers in separate Selenium containers.',
	};
	const pageKey = Object.keys(pageTexts).find((key) => location.pathname.includes(key));
	if (pageKey) Object.assign(caseTexts.en, pageTexts[pageKey]);

	const legacyKeys = {
		api: {
			'api-title': 'apiTitle',
			'api-secondary': 'apiSubtitle',
			'api-about-text': 'apiAbout',
			'api-task-text': 'apiTask',
			'api-result1': 'apiResult1',
			'api-result2': 'apiResult2',
			'api-result3': 'apiResult3',
			'api-learned-text': 'apiLearned',
		},
		ssl: {
			'ssl-title': 'sslTitle',
			'ssl-secondary': 'sslSubtitle',
			'ssl-about': 'sslAbout',
			'ssl-task': 'sslTask',
			'ssl-result1': 'sslResult1',
			'ssl-result3': 'sslResult3',
			'ssl-learned': 'sslLearned',
		},
		uav: {
			'uav-title': 'uavTitle',
			'uav-secondary': 'uavSubtitle',
			'uav-about': 'uavAbout',
			'uav-task': 'uavTask',
			'uav-timeline-period': 'uavTimelinePeriod',
			'uav-timeline-duration': 'uavTimelineDuration',
			'uav-result1': 'uavResult1',
			'uav-result2': 'uavResult2',
			'uav-result3': 'uavResult3',
			'uav-result4': 'uavResult4',
			'uav-result5': 'uavResult5',
			'uav-learned': 'uavLearned',
		},
		common: {
			'aboutProject-text': 'aboutProject',
			'task-text': 'task',
			'results-text': 'results',
			'learned-text': 'learned',
			'technologies-text': 'technologies',
			'timelineText-text': 'timelineText',
		},
	};

	let legacy = null;
	try {
		const response = await fetch('translations.json');
		if (response.ok) legacy = await response.json();
	} catch {
		legacy = null;
	}

	const original = new Map();
	const remember = (element) => {
		if (!original.has(element)) original.set(element, element.innerHTML);
	};
	const put = (element, value, html = false) => {
		if (!element || value === undefined) return;
		remember(element);
		if (html) element.innerHTML = value;
		else element.textContent = value;
	};

	const page = location.pathname.split('/').pop();
	const legacySet = page.includes('case-api')
		? 'api'
		: page.includes('case-ssl')
			? 'ssl'
			: page.includes('case-uav')
				? 'uav'
				: null;

	let lang = 'ru';
	const render = () => {
		if (lang === 'ru') {
			original.forEach((html, element) => {
				element.innerHTML = html;
			});
		} else {
			const header = { name: 'Kirill Tokar' };
			put(document.querySelector('#name-text'), header.name);

			if (legacySet && legacy && legacy.en) {
				const en = legacy.en;
				Object.entries({ ...legacyKeys.common, ...legacyKeys[legacySet] }).forEach(
					([cls, key]) => {
						document
							.querySelectorAll('.' + cls)
							.forEach((element) => put(element, en[key]));
					},
				);
			}

			document
				.querySelectorAll('[data-i18n]')
				.forEach((element) => put(element, caseTexts.en[element.dataset.i18n]));
			document
				.querySelectorAll('[data-i18n-html]')
				.forEach((element) => put(element, caseTexts.en[element.dataset.i18nHtml], true));
			const cue = document.querySelector('.case-scroll-cue__text:not([data-i18n])');
			if (cue) put(cue, caseTexts.en.galleryCue);
		}
		document.documentElement.lang = lang;
		label.textContent = lang === 'ru' ? 'EN' : 'RU';
		toggle.setAttribute(
			'aria-label',
			lang === 'ru' ? 'Switch to English' : 'Переключить на русский',
		);
	};

	toggle.addEventListener('click', () => {
		lang = lang === 'ru' ? 'en' : 'ru';
		render();
	});
});