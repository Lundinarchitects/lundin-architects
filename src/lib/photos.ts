import descriptions from '../data/photo-descriptions.json';

const lookup = descriptions as Record<string, string>;

/**
 * Alt text for a project photo.
 * Uses the written description from photo-descriptions.json when there is one,
 * prefixed with the project name if the description doesn't already include it.
 * Photos uploaded later without a description get a plain, useful fallback.
 */
export function photoAlt(src: string, projectTitle: string, index = 0): string {
  const desc = lookup[src];
  if (desc) {
    const first = projectTitle.split(' ')[0].toLowerCase();
    return desc.toLowerCase().includes(first) ? desc : `${projectTitle}: ${desc}`;
  }
  return index === 0
    ? `${projectTitle} by Lundin Architects`
    : `${projectTitle} by Lundin Architects, photo ${index + 1}`;
}
