// What he made, where he worked and what he studied. Used by the home page and the résumé.
// HT Works: only what his CV says. No client or product names, no code, no screens.

export interface Product {
  /** Also its icon and its case study address */
  id: string;
  name: string;
  role: string;
  dates: string;
  line: string;
  /** One decision from its case study: that part's own heading */
  decision: string;
  /** Prayr is made by two people, so its list is not "What I made" */
  heading: string;
  points: string[];
  tools: string[];
  site: string;
}

export const products: Product[] = [
  {
    id: 'requester',
    name: 'Requester',
    role: 'Founder and Software Engineer',
    dates: '2025 to now',
    line: 'Requests and approvals for teams',
    decision: 'Approve from the email',
    heading: 'What I made',
    points: [
      'A builder for forms and approval steps, with branches side by side',
      'Rex, a built-in assistant that drafts a request or builds a form from a sentence',
      'Billing per approver, and database rules that limit members to their own workspaces',
    ],
    tools: ['TypeScript', 'Next.js', 'Python', 'Postgres', 'Cloudflare', 'Claude'],
    site: 'https://www.getrequester.com',
  },
  {
    id: 'burrow',
    name: 'Burrow',
    role: 'Founder, design and engineering',
    dates: '2026 to now',
    line: 'A file manager for Mac',
    decision: 'Your folders stay plain files',
    heading: 'What I made',
    points: [
      'Any folder as a table or a board, with columns like status or due date',
      'One search box that runs any action: press Command and K',
      'Split panes, git and a terminal in the same window',
    ],
    tools: ['Swift', 'SwiftUI', 'AppKit', 'Sparkle', 'Polar'],
    site: 'https://tryburrow.app',
  },
  {
    id: 'prayr',
    name: 'Prayr',
    role: 'Design and engineering, team of two',
    dates: 'Live since 2025',
    line: 'Prayer times, the Qur’an and du’as',
    decision: 'I built points and levels, then removed them',
    heading: 'What is in it',
    points: [
      'Prayer times from timetables or calculation, adjustable by a few minutes',
      'A prayer journal and habit tracker that work without an account',
      'Qur’an reading and recitation, du’as and a zakat calculator',
    ],
    tools: ['React', 'TypeScript', 'Supabase', 'Cloudflare'],
    site: 'https://prayr-app.com',
  },
];

export const htWorks = {
  place: 'Colombo',
  roles: [
    {
      title: 'Software Engineer',
      dates: 'Mar 2025 to now',
      points: [
        'Lead front-end delivery on 7 web and mobile products, for a team of 10 engineers',
        'Moved a live Angular app from version 13 to 21 while features kept shipping',
        'Shipped a shared component library and design tokens, now used in 3 products',
      ],
    },
    {
      title: 'Junior Software Engineer',
      dates: 'Oct 2023 to Mar 2025',
      points: [
        'Led UI engineering on 2 client projects in Flutter and Angular',
        'Added video calls and push notifications to an online consultation platform',
      ],
      /** Only on the résumé */
      more: ['Set theming and coding standards used across a 12-engineer team'],
    },
    {
      title: 'Software Engineer Intern',
      dates: 'Aug 2021 to Aug 2022',
      points: [
        'Connected blood pressure monitors over Bluetooth to a teleconsultation app',
        'Moved a web platform from Angular 9 to 12; built screens in 4 Flutter projects',
      ],
    },
  ],
  tools: ['Flutter', 'Angular', '.NET', 'Jitsi'],
};

export const placementYear = {
  title: 'Placement year',
  dates: '2021 to 2022',
  text: 'One year at HT Works, as part of the degree.',
};
