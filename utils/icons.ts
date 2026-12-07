// Icon registry for the UiIcon atom: path data for 24x24 SVG icons.
// Add an entry here and it becomes available as <UiIcon name="...">.
export const icons = {
  search: 'M11 4a7 7 0 1 0 4.2 12.6l4.1 4.1 1.4-1.4-4.1-4.1A7 7 0 0 0 11 4Zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z',
  menu: 'M4 6h16v2H4V6Zm0 5h16v2H4v-2Zm0 5h10v2H4v-2Z',
  close: 'm6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5Z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z',
  arrowRight: 'M13.2 5.3 19.9 12l-6.7 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3 1.4-1.4Z',
  arrowLeft: 'm10.8 5.3 1.4 1.4L7.9 11H20v2H7.9l4.3 4.3-1.4 1.4L4.1 12l6.7-6.7Z',
  sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM11 1h2v3h-2V1Zm0 19h2v3h-2v-3ZM1 11h3v2H1v-2Zm19 0h3v2h-3v-2ZM4.2 2.8l2.1 2.1-1.4 1.4-2.1-2.1 1.4-1.4Zm13.4 13.4 2.1 2.1-1.4 1.4-2.1-2.1 1.4-1.4ZM2.8 19.8l2.1-2.1 1.4 1.4-2.1 2.1-1.4-1.4ZM16.2 6.3l2.1-2.1 1.4 1.4-2.1 2.1-1.4-1.4Z',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm-1 3v6l5 3 1-1.7-4-2.3V7h-2Z',
  route: 'M6 3a3 3 0 0 0-1 5.8V15a5 5 0 0 0 5 5h3v-2h-3a3 3 0 0 1-3-3V8.8A3 3 0 0 0 6 3Zm12 0a3 3 0 0 0-3 3c0 2.2 3 6 3 6s3-3.8 3-6a3 3 0 0 0-3-3Z',
  leaf: 'M20 3c-9 0-15 4-15 11 0 2 .6 3.6 1.4 4.8L4 21.2 5.4 22.6l2.4-2.4C9 21.1 10.5 21.5 12 21.5 18 21.5 21 15 20 3ZM8.5 17.5C10 12 14 9 17 8c-4 2.5-6.5 6-7.4 10.4l-1.1-.9Z',
  landmark: 'M12 2 3 6.5V9h18V6.5L12 2ZM5 11v7h2v-7H5Zm4 0v7h2v-7H9Zm4 0v7h2v-7h-2Zm4 0v7h2v-7h-2ZM3 20v2h18v-2H3Z',
  church: 'M11 1h2v3h2v2h-2v2.3l6 4.2V22h-5v-5a2 2 0 1 0-4 0v5H5v-9.5l6-4.2V6H9V4h2V1Z'
} as const

export type IconName = keyof typeof icons
