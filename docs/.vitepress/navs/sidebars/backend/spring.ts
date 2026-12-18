import { default as PATHS } from "../../paths";

const SPRING_CORE = PATHS.BACKEND_SPRING + "core/";

const SIDEBAR_BACKEND_SPRING = [
	{ text: "<-- Backend", link: PATHS.BACKEND_INDEX },
	{ text: "Overview - Spring", link: PATHS.BACKEND_SPRING },
	{
		text: "Spring Core",
		collapsed: true,
		items: [
			{ text: "Overview", link: SPRING_CORE },
			{ text: "Core 2", link: SPRING_CORE },
		],
	},
	{
		text: "Spring AOP",
		items: [
			{ text: "Overview", link: SPRING_CORE },
			{ text: "Core 2", link: SPRING_CORE },
		],
	},
	{
		text: "Spring Boot",
		items: [
			{ text: "Overview", link: SPRING_CORE },
			{ text: "Core 2", link: SPRING_CORE },
		],
	},
	{
		text: 'Next Steps',
		items: [
			{ text: "References", link: PATHS.BACKEND_SPRING + "refs" },
			{ text: "What's Next?", link: PATHS.BACKEND_SPRING + "whats-next" },
		],
	},
];

export default SIDEBAR_BACKEND_SPRING;
