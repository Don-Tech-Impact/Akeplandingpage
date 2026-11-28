import type { MessageKey } from '../../../i18n/en';

export type TeamMember = {
  name: string;
  photo: string;
  linkedin: string;
  email: string;
  roleKey: MessageKey;
  bioKey: MessageKey;
};

// Single source of truth for the team shown on the homepage and the About page.
export const TEAM: TeamMember[] = [
  {
    name: 'Abdulai Tamba Lebbie',
    photo: '/team/abdulai-tamba-lebbie.jpg',
    linkedin: 'https://www.linkedin.com/in/abdulai-tamba-lebbie-9556919b/',
    email: 'atlebbie@gmail.com',
    roleKey: 'about.founderRole',
    bioKey: 'about.founderBio',
  },
  {
    name: 'Akinola Lanre',
    photo: '/team/akinola-lanre-olusegun.jpeg',
    linkedin: 'https://www.linkedin.com/in/akinola-lanre-olusegun-409784102/',
    email: 'akinolalanre75@gmail.com',
    roleKey: 'about.cofounderRole',
    bioKey: 'about.cofounderBio',
  },
];
