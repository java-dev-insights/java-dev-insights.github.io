import { default as PATHS } from '../../paths';

const SIDEBAR_EXP = [
      { text: 'Overview', link: PATHS.EXP },
      {
        text: 'Reviews',
        items: [
          { text: 'Linkedin', link: PATHS.EXP + "linkedin" },
        ]
      },
      {
        text: 'Work',
        items: [
          { text: 'Appraisals', link: PATHS.EXP+'appraisals' },
          { text: 'Roles (P3-P4)', link: PATHS.EXP+'roles' },
          { text: 'KCA', link: PATHS.EXP+'kca' },
          { text: 'To Do', link: PATHS.EXP+'todo' },
        ]
      },
      {
        text: 'User Stories',
        items: [
          { text: 'Fraud', link: PATHS.EXP+'examples/markdown-examples' },
          { text: 'Runtime API Examples', link: PATHS.EXP+'examples/api-examples' },
        ]
      },
    ]

export default SIDEBAR_EXP;