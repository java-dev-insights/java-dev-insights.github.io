# Artificial Intelligence (AI)

- FREE Claude Certification [official](https://www.linkedin.com/posts/ruben-hassid_claude-is-offering-13-ai-courses-certificates-share-7445684539307241472-Clng/)

> backend developer vs AI engineer

<MyYoutubeComponent video-id="1Le2yeng2q0" title="MCP vs RAG vs AI Agents: How They Work Together? | MindMajix"/><br/>
<MyYoutubeComponent video-id="fv-q2i-hTis" title="12 AI Concepts To Be Irreplaceable in 2027 (Mid to Senior)"/><br/>
<MyYoutubeComponent video-id="umdwWa2PP2I" title="example_ignore"/><br/>
<YouTubeEmbed video-id="IauULFe1j-A" /><br/>

<YouTubeEmbed video-id="kn6dxL53NkM" /><br/>

<MyYoutubeComponent video-id="ZaPbP9DwBOE" title="Don't learn AI Agents without Learning these Fundamentals"/><br/>
<MyYoutubeComponent video-id="wlpBCazAY9Q" title="AI-Assisted Coding Tutorial – OpenClaw, GitHub Copilot, Claude Code, CodeRabbit, Gemini CLI"/><br/>

<MyYoutubeComponent video-id="SAh7b2L2lvA" title="AI and LLM Fundamentals for Java Developers Full Course (5.5 Hours)"/><br/>
<MyYoutubeComponent video-id="ySw7u7Zn_P4" title="CICD in 27 mins"/><br/>
<MyYoutubeComponent video-id="VpTGjtykbYs" title="Floorplan: Understand an AI-Built Codebase Without Reading Code"/><br/>
<MyYoutubeComponent video-id="tYchws8hpd8" title="AI Harness Engineering - Forward Deployed Engineering Tutorial"/><br/>
<MyYoutubeComponent video-id="7JFbMG-1Mls" title="Spec-Driven Development with Claude Code Simply Explained"/><br/>
<MyYoutubeComponent video-id="Ll1kkvVzPHo" title="AI evals"/><br/>
<MyYoutubeComponent video-id="gx4J9WvG1cY" title="Stanford CME295 Transformers & LLMs | Autumn 2026 | Lecture 9 - Trending Topics"/><br/>
<MyYoutubeComponent video-id="swvzKSOEluc" title="RAG Crash Course for Beginners"/><br/>
<MyYoutubeComponent video-id="jGg_1h0qzaM" title="LangGraph Complete Course for Beginners – Complex AI Agents with Python"/><br/>
<MyYoutubeComponent video-id="hVRjUvjDQwE" title="Claude Code & Claude AI Full Course 2026 (No Coding Needed)"/><br/>
<MyYoutubeComponent video-id="u2QqWkMv3Lg" title="Claude Code Full Course 2026 | How Senior Engineers Actually Build with AI"/><br/>


- Skills Plan : [AI Agents](skills/ai-agents) and [Agentic AI](skills/agentic-ai)

Local LLMs
<YouTubeEmbed video-id="OSnAd5SuT_k" /><br/>
Create one for java as well

## Notes for Oreilly Courses

- [TODO in AI nav](todo)
- [Using AI as Personal Learning Coach](ai-learning-coach)
- [GitHub Copilot](github-copilot)
- [Spring AI](spring-ai) : [Introduction](introduction)
- [Claude](claude)
- [MCP](mcp)
- [OpenCode and GitAI](opencode)
- Comparisions
  

## References

- Text
  - [Agent Skills Vs MCP Vs Prompts Vs Projects Vs Subagents :A Comparative Analysis](https://medium.com/@tahirbalarabe2/agent-skills-vs-mcp-vs-prompts-vs-projects-vs-subagents-a-comparative-analysis-7a36cd85cb74){target="_blank"}
- Video
  - [Harvard CS50’s Artificial Intelligence with Python – Full University Course](https://www.youtube.com/watch?v=5NgNicANyqM){target="_blank"}
  - [All Machine Learning algorithms explained in 17 min](https://www.youtube.com/watch?v=E0Hmnixke2g){target="_blank"}
  - [How JP Morgan Built An AI Agent for Investment Research with LangGraph - LangChain Interrupt](https://www.youtube.com/watch?v=yMalr0jiOAc){target="_blank"}

```
AGENT = Model + Harness + UI
```


## Why AI for Java Developers?

- Industry-wide AI Adoption?
  - Retail
  - Healthcare
  - etc
- Enhance Problem Solving Abilities
- Stay Competitive in the Job Market


### Items Covered
- Intro to LLM OpenAPI ChatGPT
- Chat based AI apps using OpenAI APIs
- Prompt Engineering
- Generate Structured Data with OpenAI
- Function Calling using Tools with OpenAI
- RAG Based Q&A
- Multimodality : Images, Vision and Audio with OpenAI
- Run LLMs locally and build AI apps interact with them.

## Spring AI

- Module for building applications using LLM for easy AI integration into Spring Framework
- Builds Enterprise-Grade AI applications
- spring-ai docs [here](https://docs.spring.io/spring-ai/reference/index.html){target="_blank"}

## Using OpenAI with spring-ai

- Account Setup
  - Create [OpenAI account](https://openai.com/){target="_blank"}
  - create APIkey and store it as env variable
  - check the playground and do compare by asking same question - `What is an LLM?`
    - 4o vs 4o-mini
    - 4o gives options
    - 4o-mini assumed we asked for Large Language Model
- Install Java 24 using sdkman `sdk list java` and `sdk install java 24.0.1-tem`
- clone instructor's project [here](https://github.com/dilipsundarraj1/spring-ai){target="_blank"}
- `org.springframework.ai:spring-ai-starter-model-openai` and property `spring.ai.openai.api-key=${OPENAI_KEY}`
- ChatClient calls internally OpenAI chat completion endpoint [here](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create){target="_blank"}
- Promt, Tokens and Tokenizations
  - `user prompt -> tokenizations -> Processing using Transformer Architecture -> Generate Tokens -> De-tokenization -> output`
- importatnt params - `temprature` (lower is more relvant response), `max_completion_tokens`
- Prompt - `User Message` + `System Message` + `Assistant Message`
  - system message like *SystemMessage("You are a helpful assistant, who can answer java based questions. For any other questions, please respond with I don't know in a funny way!");
- Streaming ChatClient response (Async - Non blocking) using Flux in response instead of sync response Object
- conversation - What's my name return don't know an

```java
ChatClient.builder().build()
.prompt()
.user(userInput.prompt())
.system(systemMessage)
.call()
.content()
```

- SpringAdvisors

## From old Notebook

- AI-first Professionals
- Get AI to execute things for you
- AI will take 4 out of 5 jobs, Also create new Jobs/roles
- AI agents, systems, swarms
- PROMPTS Framework
  - Pick
  - Refine
  - Operate
  - Make
  - Productize
  - Trigger
  - Synthesize
- Claude
  - Models : Haiku, Sonnet, Opus, Fable
  - Efforts : Low, Medium, high, Extra, Max
- Other prompt framework = ART framework : Act, Request and Terms
- Skills : Teach AI once and re-use in future repeatedly
- /skill-creator
- [getmulti](https://getmulti.ai/)
  - compare mode for prompt results
  - Ask + auto-route -> selects best AI model and provider -> second opinion from other model
- CLAUDE DESIGN
  - AI readiness report website/tool for example
  - Setup design system : use website url and scrape site design design and generate a library for claude to re-use
  - template
  - Publish this artifact
- AI can act as Copyrighter, Career Counsellor, Data visualizer
- Use it as AI graphic designer
- CLAUDE COWORK
  - Use in desktop app
  - like an employee
  - Add a folder for its access
- Example : Use AI employee to search for jobs
  - cowork with folder access having your resume
  - Add linked in connector to search jobs and job description
  - Find matching Jobs, Tailor Resume
- Happenstance for research
- n8n, zapier
- Use Ai for content creation - insta, youtube, slides etc
