/**
 * Single source of truth for site identity. Everything here is FICTIONAL
 * placeholder data: replace it with your own details.
 */
export const site = {
  title: 'Wren Halloway',
  role: 'Independent researcher, coastal systems',
  description:
    'Placeholder research site for a fictional independent researcher studying how salt marshes, tides and people negotiate the shoreline.',
  email: 'hello@halloway.example',
  location: 'Somewhere on a tidal estuary',
  author: 'Wren Halloway',
  /** Used to emphasise the site owner in author lists. */
  authorMatch: 'Halloway',
  elsewhere: [
    { label: 'ORCID', url: 'https://orcid.org/0000-0000-0000-0000' },
    { label: 'Code', url: 'https://git.example/whalloway' },
    { label: 'Scholar profile', url: 'https://scholar.example/whalloway' },
  ],
  nav: [
    { label: 'About', path: '/about/' },
    { label: 'Publications', path: '/publications/' },
    { label: 'Projects', path: '/projects/' },
    { label: 'Notes', path: '/blog/' },
    { label: 'Contact', path: '/contact/' },
  ],
} as const;
