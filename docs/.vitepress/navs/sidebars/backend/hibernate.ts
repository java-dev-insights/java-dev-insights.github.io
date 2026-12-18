import { default as PATHS } from "../../paths";

const HIBERNATE_CORE = PATHS.BACKEND_HIBERNATE + "core/";

const SIDEBAR_BACKEND_HIBERNATE = [
	{ text: "<-- Backend", link: PATHS.BACKEND_INDEX },
	{ text: "Overview - Hibernate", link: PATHS.BACKEND_HIBERNATE },
	{
		text: "Hibernate Core",
		collapsed: true,
		items: [
			{ text: "Overview", link: HIBERNATE_CORE },
			{ text: "Core 2", link: HIBERNATE_CORE },
		],
	},
	{
		text: "Hibernate AOP",
		items: [
			{ text: "Overview", link: HIBERNATE_CORE },
			{ text: "Core 2", link: HIBERNATE_CORE },
		],
	},
	{
		text: "Hibernate Boot",
		items: [
			{ text: "Overview", link: HIBERNATE_CORE },
			{ text: "Core 2", link: HIBERNATE_CORE },
		],
	},
	{
		text: 'Next Steps',
		items: [
			{ text: "References", link: PATHS.BACKEND_HIBERNATE + "refs" },
			{ text: "What's Next?", link: PATHS.BACKEND_HIBERNATE + "whats-next" },
		],
	},
];

export default SIDEBAR_BACKEND_HIBERNATE;
