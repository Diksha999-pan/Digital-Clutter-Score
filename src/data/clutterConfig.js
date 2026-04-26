export const clutterInputs = [
  {
    key: 'tabs',
    label: 'Open tabs',
    hint: 'How many browser tabs are hanging around?',
    max: 60,
    step: 1,
  },
  {
    key: 'downloads',
    label: 'Downloads',
    hint: 'Count the files waiting in your downloads folder.',
    max: 150,
    step: 1,
  },
  {
    key: 'bookmarks',
    label: 'Bookmarks',
    hint: 'How many saved links still need a tidy-up?',
    max: 200,
    step: 1,
  },
]

export const initialValues = {
  tabs: 14,
  downloads: 32,
  bookmarks: 68,
}
