export interface CommunityStory {
  id: string;
  title: string;
  organisation?: string;
  period?: string;
  summary: string;
  photoSrc?: string;
}

export const COMMUNITY_CONTENT = {
  eyebrow: 'Community & Social Impact',
  heading: 'Beyond Myself.',
  statement:
    'I believe growth means more than what we achieve for ourselves. It also means what we contribute, the people we support, and the difference we try to make.',
  reflection:
    'Volunteering and community work keep technology grounded in real human needs. Whether through helping people directly, collaborating on local initiatives, or building tools around everyday safety and wellness, the goal stays simple: leave people better supported than before.',
  pillars: [
    {
      code: '01',
      title: 'Showing Up',
      detail: 'Volunteering time and effort with sincerity—prioritising presence and usefulness over recognition.',
    },
    {
      code: '02',
      title: 'Shared Progress',
      detail: 'Believing that technical learning carries greater meaning when it helps strengthen the communities around us.',
    },
    {
      code: '03',
      title: 'Human-First Purpose',
      detail: 'Building projects like eye-wellness support and site-safety monitoring with real people in mind.',
    },
  ],
};

/**
 * Add verified volunteering photographs, organisations, and activities here as they are documented.
 * Kept intentionally empty so no organisation, event, or impact metric is ever fabricated.
 */
export const COMMUNITY_STORIES: CommunityStory[] = [];
