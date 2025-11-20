export const APP_NAME = 'Sincere';

export const ROUTES = {
  HOME: '/',
  EXPLORE: '/explore',
  COLLECTIONS: '/collections',
  HISTORY: '/history',
  STORE: '/store',
  WATCH_LATER: '/watch',
  LIBRARY: '/library',
  SETTINGS: '/settings',
  PROFILE: '/profile',
} as const;

export const MENU_SECTIONS = [
  {
    items: [
      { icon: 'Home', label: 'Home', path: ROUTES.HOME },
      { icon: 'Compass', label: 'Explore', path: ROUTES.EXPLORE },
    ],
  },
  {
    title: 'Collections',
    items: [
      { icon: 'Library', label: 'Collections', path: ROUTES.COLLECTIONS },
      { icon: 'History', label: 'History', path: ROUTES.HISTORY },
      { icon: 'Clock', label: 'Watch', path: ROUTES.WATCH_LATER },
      { icon: 'Bookmark', label: 'Library', path: ROUTES.LIBRARY },
      { icon: 'Store', label: 'Store', path: ROUTES.STORE },
    ],
  },
] as const;
