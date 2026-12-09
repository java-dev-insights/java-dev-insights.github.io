import { default as PATHS } from "../../paths";

const HLD_DISTRIBUTED_SYSTEMS = PATHS.INTERVIEW_HLD + "distributed-systems/";

const SIDEBAR_INTERVIEW_HLD = [
	{ text: "<-- Interview Landscape", link: PATHS.INTERVIEW_INDEX },
	{ text: "HLD", link: PATHS.INTERVIEW_HLD },
	{ text: "References", link: PATHS.INTERVIEW_HLD + "refs" },
	{
		text: "Concepts",
		collapsed: false,
		items: [
            { text: "Overview", link: PATHS.INTERVIEW_HLD + "concepts/" },
			{ text: "One to Million", link: PATHS.INTERVIEW_HLD + "concepts/one-to-million" },
			{ text: "CAP Theorem", link: PATHS.INTERVIEW_HLD + "concepts/cap-theorem" },
			{ text: "Consistency Models", link: PATHS.INTERVIEW_HLD + "concepts/consistency-models" },
			{ text: "Load Balancing", link: PATHS.INTERVIEW_HLD + "concepts/load-balancing" },
			{ text: "Caching", link: PATHS.INTERVIEW_HLD + "concepts/caching" },
			{ text: "Database Sharding", link: "database-sharding" },
			{ text: "Message Queues", link: "message-queues" },
			{ text: "Pub/Sub Systems", link: "pub-sub-systems" },
			{ text: "Distributed Systems", link: "distributed-systems" },
			{ text: "Master Design Template", link: "master-template" },
			{ text: "Back envelop Estimation", link: "back-envelope-estimation" },
			{ text: "Trade Offs", link: "trade-offs" },
			{ text: "CAP Theorem", link: "cap-theorem" },
			{ text: "Consistency Models", link: "consistency-models" },
			{ text: "Load Balancing", link: "load-balancing" },
			{ text: "Caching", link: "caching" },
			{ text: "Database Sharding", link: "database-sharding" },
			{ text: "Message Queues", link: "message-queues" },
			{ text: "Pub/Sub Systems", link: "pub-sub-systems" },
			{ text: "Distributed Systems", link: "distributed-systems" },
		],
	},
    { text: "Networks", link: PATHS.INTERVIEW_HLD+"networks" },
    { text: "API Design", link: PATHS.INTERVIEW_HLD+"api" },
	{
		text: "Distributed Systems",
		collapsed: true,
		items: [
			{ text: "Overview", link: HLD_DISTRIBUTED_SYSTEMS },
			{ text: "Distributed transactions", link: HLD_DISTRIBUTED_SYSTEMS + "transactions" },
			{ text: "ACID vs BASE transactions", link: HLD_DISTRIBUTED_SYSTEMS + "acid-vs-base" },
			{ text: "Communication", link: HLD_DISTRIBUTED_SYSTEMS + "communication" },
			{ text: "Load Balancing", link: HLD_DISTRIBUTED_SYSTEMS + "load-balancing" },
			{ text: "Caching", link: HLD_DISTRIBUTED_SYSTEMS + "caching" },
			{ text: "Database Sharding", link: HLD_DISTRIBUTED_SYSTEMS + "database-sharding" },
			{ text: "Message Queues", link: HLD_DISTRIBUTED_SYSTEMS + "message-queues" },
			{ text: "Pub/Sub Systems", link: HLD_DISTRIBUTED_SYSTEMS + "pub-sub-systems" },
			{ text: "Distributed Systems", link: HLD_DISTRIBUTED_SYSTEMS + "distributed-systems" },
		],
	},
	{
		text: "FAQs - HLD",
		collapsed: false,
		items: [
			{ text: "Faqs", link: "faqs/" },
			{ text: "Core Infra & Platforms", collapsed: false, items: [{ text: "Rate Limiting", link: "rate-limiting" }] },

			{ text: "Content & Social Media", collapsed: false, items: [] },
			{ text: "E-Commerce, Mobility & Logistics", collapsed: false, items: [] },
			{
				text: "Productivity & Content Management",
				collapsed: false,
				items: [
					{ text: "URL Shortening", link: "url-shortening" },
					{ text: "URL Shortening", link: "url-shortening" },
				],
			},
			{ text: "Financial Systems", collapsed: false, items: [] },
			{ text: "Notification System", link: "notification-system" },
		],
	},
];

export default SIDEBAR_INTERVIEW_HLD;
