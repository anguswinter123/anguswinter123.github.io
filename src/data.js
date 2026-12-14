// All site content lives here, so updating the portfolio means editing one file.

export const profile = {
  name: 'Angus Winter',
  location: 'Cardiff and Swansea',
  status: 'Looking for a summer 2027 internship in AI engineering or data.',
  email: 'angusvintiz@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/anguswinter123' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/angus-winter-178077316/' },
    { label: 'Email', href: 'mailto:angusvintiz@gmail.com' },
  ],
}

export const projects = [
  {
    name: 'Campus',
    role: 'Founder',
    when: '2026',
    summary: 'A social app for students to find people on other courses to build projects with.',
    details: [
      'Built, deployed and marketed it myself. Around 50 students posted on it regularly.',
      'Had the app pentested with help from a master’s student, and worked through data protection and accessibility rules.',
      'Accepted onto Hex’s student startup accelerator after interviews.',
      'Offline while I rework the idea for a relaunch.',
    ],
    stack: ['Python', 'Flask', 'JavaScript', 'Tailwind CSS', 'Render', 'Cloudflare'], // TODO: confirm
    href: 'https://campusapp.co.uk',
  },
  {
    name: 'Audvize',
    role: 'Solo',
    when: '2025–26',
    summary: 'An iOS app for daily audio reflection on the skills you want to improve.',
    details: [
      'Speak into the microphone about an area of your life, like a soft skill, and follow course-based content.',
      'Used the OpenAI API for the AI features and added Apple Pay for payments.',
    ],
    stack: ['Swift', 'SwiftUI', 'OpenAI API', 'Apple Pay'],
  },
  {
    name: 'Leadership framework tool',
    role: 'Team of 4',
    when: '2026',
    summary: 'Software for Wales Millennium Centre that shows which staff are ready for leadership roles.',
    details: [
      'Worked mainly on the database design, the process for managers to complete and submit assessments, and the feedback staff receive.',
    ],
    stack: ['Java', 'Spring Boot', 'MariaDB'], // TODO: confirm
  },
  {
    name: 'Meeting management system',
    role: 'Team of 4',
    when: '2026',
    summary: 'A system for Libra Europe’s consulting partners to manage meetings linked to their contracts.',
    details: [
      'Led the planning, did a large share of the development and presented to the client.',
      'The client rated our presentation the best of the 4–5 teams.',
    ],
    stack: ['Java', 'Spring Boot', 'MariaDB'], // TODO: confirm
  },
  {
    name: 'Git post-mortem generator',
    role: 'Hackathon',
    when: '2026',
    summary: 'Reads Git diffs and uses AI to write post-mortem summaries automatically.',
    details: ['Built at an AIESEC hackathon at Cardiff University, on the ETLR platform.'],
    stack: ['Python', 'Git', 'LLM API'], // TODO: confirm
  },
  {
    name: 'Zoltan Rubbish Removal',
    role: 'Client',
    when: '', // TODO: add year
    summary: 'A website for a paying client I found by cold calling.',
    details: [
      'Took the client through design drafts and changes, then delivered at the agreed price. I still host it.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
]

export const experience = [
  {
    role: 'Chef',
    place: 'Three Cliffs Bay Holiday Park',
    when: 'Summer 2026',
    note: 'Ran breakfast and lunch service on my own and opened the kitchen at weekends.',
  },
  {
    role: 'Kitchen porter, then chef',
    place: 'Three Cliffs Coffee Shop',
    when: '2021–25',
    note: 'Worked up to running weekend prep and trained new staff.',
  },
  {
    role: 'BSc Applied Software Engineering',
    place: 'Cardiff University',
    when: '2025–28',
    note: '80% average in first year.',
  },
]

export const skills = [
  'Java', 'Python', 'JavaScript', 'Swift', 'SQL', 'Spring Boot', 'Flask', 'React',
  'SwiftUI', 'Tailwind CSS', 'MariaDB', 'Git', 'GitHub Actions', 'OpenAI API', 'Claude API',
]
