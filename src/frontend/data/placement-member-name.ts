export const placementMemberNameKey = (name: string): string =>
  name
    .trim()
    .toLowerCase()
    .replace(/^(?:(?:professor|prof|dr|mr|mrs|ms)\.?\s+)+/, '')
    .replace(/\s+/g, ' ')
