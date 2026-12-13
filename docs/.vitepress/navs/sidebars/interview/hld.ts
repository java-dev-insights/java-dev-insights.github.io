import { default as PATHS } from "../../paths";

const HLD_DISTRIBUTED_SYSTEMS = PATHS.INTERVIEW_HLD + "distributed-systems/";
const HLD_CASE_STUDIES = PATHS.INTERVIEW_HLD + "faqs/";

const SIDEBAR_INTERVIEW_HLD = [
	{ text: "<-- Interview Landscape", link: PATHS.INTERVIEW_INDEX },
	{ text: "HLD", link: PATHS.INTERVIEW_HLD },
	{ text: "Dump", link: PATHS.INTERVIEW_HLD + "concepts" },
	{
		text: "Next Steps",
		collapsed: true,
		items: [
			{ text: "References", link: PATHS.INTERVIEW_HLD + "refs" },
			{ text: "Study Plan", link: PATHS.INTERVIEW_HLD + "plan" },
			{ text: "Master Design Template", link: PATHS.INTERVIEW_HLD + "master-template" },
		],
	},
	{
		text: "Concepts",
		collapsed: true,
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
			{ text: "Back envelop Estimation", link: "back-envelope-estimation" },
			{ text: "Trade Offs", link: "trade-offs" },
			{ text: "CAP Theorem", link: "cap-theorem" },
			{ text: "Consistency Models", link: "consistency-models" },
			{ text: "Load Balancing", link: "load-balancing" },
			{ text: "Caching", link: "caching" },
			{ text: "Database Sharding", link: "database-sharding" },
			{ text: "Message Queues", link: "message-queues" },
			{ text: "Pub/Sub Systems", link: "pub-sub-systems" },
		],
	},
	{ text: "Interview framework", collapsed: true, items: [] },
	{ text: "Architecture foundations", collapsed: true, items: [] },
	{ text: "Monolithic Architecture", collapsed: true, items: [] },
	{ text: "Networking", collapsed: true, items: [
		{ text: "Overview", link: PATHS.INTERVIEW_HLD + "networking/" },
	] },
	{ text: "Scalability & Performance", collapsed: true, items: [] },
	{ text: "Database Design", collapsed: true, items: [
		{ text: "Overview", link: PATHS.INTERVIEW_HLD + "database-design/" },
	] },
	{ text: "API Design", collapsed: true, items: [
		{ text: "Overview", link: PATHS.INTERVIEW_HLD + "api-design/" },
	] },
	{ text: "Asynchronous processing and messaging", collapsed: true, items: [] },
	{ text: "Distributed Systems", collapsed: true, items: [] },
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
	{ text: "Architecture patterns", collapsed: true, items: [
		{ text: "Structural patterns", collapsed: true, items: [] },
		{ text: "Behavioural & Resilience Patterns", collapsed: true, items: [] },
	] },
	{ text: "Architecture Anti-Patterns", collapsed: true, items: [
		{ text: "Common Anti-Patterns", collapsed: true, items: [] },
	{ text: "Failure-mode anti-patterns", collapsed: true, items: [] },
	] },
	{ text: "Cryptography & Security", collapsed: true, items: [] },
	{
		text: "Case Studies 🔥",
		collapsed: false,
		items: [
			{ text: "FAQs", link: HLD_CASE_STUDIES },
			{
				text: "Core Infra & Platforms",
				collapsed: true,
				items: [
					{ text: "Rate Limiting", link: HLD_CASE_STUDIES + "infra/rate-limiting" },
					{ text: "Distributed ID Generator", link: HLD_CASE_STUDIES + "infra/distributed-id-generator" },
					{ text: "Notification Service", link: HLD_CASE_STUDIES + "infra/notification-service" },
					{ text: "Metrics & Monitoring", link: HLD_CASE_STUDIES + "infra/metrics-monitoring" },
					{ text: "Distributed Caching", link: HLD_CASE_STUDIES + "infra/distributed-caching" },
					{ text: "Webhook Delivery", link: HLD_CASE_STUDIES + "infra/webhook-delivery" },
					{ text: "Search Autocomplete", link: HLD_CASE_STUDIES + "infra/search-autocomplete" },
					{ text: "Distributed Job Scheduler", link: HLD_CASE_STUDIES + "infra/distributed-job-scheduler" },
				],
			},
			{
				text: "Content & Social Media",
				collapsed: true,
				items: [
					{ text: "Content Streaming", link: HLD_CASE_STUDIES + "social/content-streaming" },
					{ text: "Social Media Feed", link: HLD_CASE_STUDIES + "social/social-media-feed" },
					{ text: "Chat Application", link: HLD_CASE_STUDIES + "social/chat-application" },
					{ text: "Live Streaming System", link: HLD_CASE_STUDIES + "social/live-streaming-system" },
					{ text: "Ad-Click Aggregator", link: HLD_CASE_STUDIES + "social/ad-click-aggregator" },
				],
			},
			{
				text: "E-Commerce, Mobility & Logistics",
				collapsed: true,
				items: [
					{ text: "E-Commerce Platform", link: HLD_CASE_STUDIES + "commerce/e-commerce-platform" },
					{ text: "Ride Booking System", link: HLD_CASE_STUDIES + "commerce/ride-booking-system" },
					{ text: "Food Delivery System", link: HLD_CASE_STUDIES + "commerce/food-delivery-system" },
					{ text: "Ticket Booking System", link: HLD_CASE_STUDIES + "commerce/ticket-booking-system" },
				],
			},
			{
				text: "Productivity & Content Management",
				collapsed: true,
				items: [
					{ text: "URL Shortening", link: HLD_CASE_STUDIES + "productivity/url-shortening" },
					{ text: "Web Crawler", link: HLD_CASE_STUDIES + "productivity/web-crawler" },
					{ text: "Cloud File Storage", link: HLD_CASE_STUDIES + "productivity/cloud-file-storage" },
					{ text: "Collab Docs Editor", link: HLD_CASE_STUDIES + "productivity/collab-docs-editor" },
				],
			},
			{
				text: "Financial Systems",
				collapsed: true,
				items: [
					{ text: "Digital Wallet", link: HLD_CASE_STUDIES + "financial/digital-wallet" },
					{ text: "Payment Gateway", link: HLD_CASE_STUDIES + "financial/payment-gateway" },
					{ text: "Trading System", link: HLD_CASE_STUDIES + "financial/trading-system" },
					{ text: "Fraud Detection", link: HLD_CASE_STUDIES + "financial/fraud-detection" },
					{ text: "Risk Management", link: HLD_CASE_STUDIES + "financial/risk-management" },
				],
			},
		],
	},
];

export default SIDEBAR_INTERVIEW_HLD;
