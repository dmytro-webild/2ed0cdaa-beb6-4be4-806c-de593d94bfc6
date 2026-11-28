export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About Us', pageFile: 'AboutPage' },
  { path: '/venue', label: 'Our Venue', pageFile: 'VenuePage' },
  { path: '/facilities', label: 'Facilities', pageFile: 'FacilitiesPage' },
  { path: '/events', label: 'Events', pageFile: 'EventsPage' },
  { path: '/gallery', label: 'Gallery', pageFile: 'GalleryPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];
