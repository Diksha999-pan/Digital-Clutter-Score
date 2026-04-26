const SCORE_LIMITS = {
  tabs: 60,
  downloads: 150,
  bookmarks: 200,
}

export function calculateClutterScore(values) {
  const normalized =
    values.tabs / SCORE_LIMITS.tabs +
    values.downloads / SCORE_LIMITS.downloads +
    values.bookmarks / SCORE_LIMITS.bookmarks

  return Math.min(100, Math.round((normalized / 3) * 100))
}

export function getMeterState(score) {
  if (score < 35) {
    return {
      emoji: '😄',
      level: 'Clean',
      accent: '#4cc38a',
      glow: 'rgba(76, 195, 138, 0.28)',
      message: 'Your digital space feels light and easy to navigate.',
    }
  }

  if (score < 70) {
    return {
      emoji: '😐',
      level: 'Moderate',
      accent: '#f0c85d',
      glow: 'rgba(240, 200, 93, 0.28)',
      message: 'A quick reset session would make things feel smoother.',
    }
  }

  return {
    emoji: '😵',
    level: 'Cluttered',
    accent: '#f17773',
    glow: 'rgba(241, 119, 115, 0.28)',
    message: 'A small cleanup sprint could give you instant breathing room.',
  }
}

export function getSuggestions(values) {
  const items = []

  if (values.tabs > 20) items.push('Close unused tabs')
  if (values.downloads > 50) items.push('Delete old downloads')
  if (values.bookmarks > 100) items.push('Organize bookmarks')

  if (!items.length) {
    items.push('You are in a good zone. Keep maintaining the habit.')
  }

  return items
}
