import { default as PATHS } from '../../paths';

const SIDEBAR_DEFAULT_AI = [
      { text: 'Overview', link: PATHS.AI_INDEX },
      {
        // text: 'Examples',
        items: [
          { text: 'Introduction', link: PATHS.AI_INDEX+'intro' },
          { text: 'MCP', link: PATHS.AI_INDEX+'mcp' },
          { text: 'AI Agents', link: PATHS.AI_INDEX+'ai-agents' },
          { text: 'Agentic AI', link: PATHS.AI_INDEX+'agentic-ai' },
          { text: 'AI Engg Frameworks', link: PATHS.AI_INDEX+'frameworks/' },
          { text: 'AI Tools', link: PATHS.AI_INDEX+'ai-tools' },
        ]
      },{
        text: 'Claude',
        items: [
          { text: 'Introduction', link: PATHS.AI_INDEX+'claude/' },
          { text: 'Claude Code', link: PATHS.AI_INDEX+'claude/code' },
        ]
      },
    ]

export default SIDEBAR_DEFAULT_AI;