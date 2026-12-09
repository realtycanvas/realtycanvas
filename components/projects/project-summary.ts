/**
 * Builds the "answer-first" summary that sits directly under a project page's
 * H1, as asked for in section F.2 of the content team's SEO / AEO / GEO
 * Implementation Pack (9 December 2026): two plain factual sentences that an AI
 * assistant can quote without reading the rest of the page.
 *
 * Every value comes from the project's own record. Fields are omitted when they
 * are empty rather than guessed at, because coverage across the 60 live projects
 * is uneven: category, status, RERA ID and land area are set on nearly all of
 * them, while locality (24/60), type (14/60) and floor-plan titles are not.
 *
 * No adjectives: the pack rules out "best", "ultra-premium" and the like in this
 * block.
 */

export type ProjectSummaryInput = {
  title: string;
  category: string | null;
  status: string | null;
  locality: string | null;
  city: string | null;
  developerName: string | null;
  description?: string | null;
  highlightLabels?: string[];
  landArea: string | null;
  numberOfTowers: number | null;
  reraId: string | null;
};

const LOW_RISE = /low[\s-]?rise|independent floor|builder floor/i;

/**
 * "Towers" is wrong for a low-rise development. Adani Samsara Ivana, for one,
 * stores 65 in `numberOfTowers`, but its 260 homes are 4 independent floors in
 * each of 65 low-rise blocks - "65 towers" on 7.5 acres reads as an error. The
 * count is right; only the noun is wrong, so it is taken from the project's own
 * description and highlights rather than assumed.
 */
export function isLowRise(project: Pick<ProjectSummaryInput, 'description' | 'highlightLabels'>) {
  if (LOW_RISE.test(project.description ?? '')) return true;
  return (project.highlightLabels ?? []).some((label) => LOW_RISE.test(label ?? ''));
}

/** Label for `numberOfTowers`, singular or plural, for this kind of project. */
export function towerLabel(project: ProjectSummaryInput, count: number) {
  const noun = isLowRise(project) ? 'low-rise block' : 'tower';
  return count === 1 ? noun : `${noun}s`;
}

const STATUS_WORDS: Record<string, string> = {
  READY: 'ready-to-move',
  UNDER_CONSTRUCTION: 'under-construction',
};

const CATEGORY_WORDS: Record<string, string> = {
  RESIDENTIAL: 'residential',
  COMMERCIAL: 'commercial',
};

/**
 * `title` is often a marketing line rather than a name - "4S The Aurrum -
 * Residential Development in Gurgaon, Haryana", "BPTP Downtown 66 - Premium
 * Living in Sector 66, Gurgaon". Everything from the first dash onwards repeats
 * what the summary is about to say, so only the part before it is used.
 */
/**
 * Titles follow a house pattern: "{Name} - {Descriptor} in {Place}", as in
 * "Elan Imperial - Commercial & Retail Hub in Sector 82, Gurgaon". The
 * descriptor repeats what the summary is about to state, so the name is
 * everything before it.
 *
 * Cutting at the first dash is not enough: a dash can sit inside the name
 * itself ("Yugen Greens: Goa's 5 - Star Golf Township"), which would leave a
 * dangling figure. So the cut is made at the first segment that opens with one
 * of the descriptors actually used, and falls back to the first dash only when
 * no descriptor is found.
 */
const DESCRIPTOR_START =
  /^(residential|commercial|premium|luxury|ultra|branded|high|retail|project|development)/i;

function shortName(title: string) {
  const segments = title.split(/\s+[-–—]\s+/).map((part) => part.trim());
  if (segments.length < 2) return title.trim();

  const descriptorAt = segments.findIndex((part, i) => i > 0 && DESCRIPTOR_START.test(part));
  if (descriptorAt > 0) {
    const name = segments.slice(0, descriptorAt).join(' – ').trim();
    if (name.length > 2) return name;
  }

  const first = segments[0];
  if (!first || first.length <= 2 || /\d$/.test(first)) return title.trim();
  return first;
}

function words(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * The developer is only named when it adds something. On many records
 * `developerName` is the project name again, sometimes reordered - "Adani
 * Lushlands", "Emaar Serenity Hills Sector 86", "Club Arcade Dlf" for a project
 * titled "DLF Club Arcade". Comparing word sets catches the reorderings that a
 * substring check misses. A developer whose words all already appear in the
 * title is dropped: at best it reads as a duplicate, at worst it asserts a
 * developer that is really the project.
 */
function usefulDeveloper(title: string, developerName: string | null) {
  const dev = (developerName ?? '').trim();
  if (!dev) return null;
  const titleWords = new Set(words(title));
  const devWords = words(dev);
  if (!devWords.length) return null;
  if (devWords.every((w) => titleWords.has(w))) return null;
  return dev;
}

function article(word: string) {
  return /^[aeiou]/i.test(word) ? 'an' : 'a';
}

export function buildProjectSummary(project: ProjectSummaryInput): string | null {
  if (!project.title?.trim()) return null;
  const name = shortName(project.title);

  const status = STATUS_WORDS[project.status ?? ''] ?? '';
  const category = CATEGORY_WORDS[project.category ?? ''] ?? '';
  const descriptor = [status, category].filter(Boolean).join(' ');
  const developer = usefulDeveloper(project.title, project.developerName);

  const locality = project.locality?.trim() || '';
  const city = project.city?.trim() || '';
  // Some records repeat the city as the locality ("goa" / "Goa").
  const placeParts = locality.toLowerCase() === city.toLowerCase() ? [city] : [locality, city];
  const place = placeParts.filter(Boolean).join(', ');
  // A few project names already carry their location ("Sobha Crescent in Sector
  // 63A, Gurugram"), so repeating it would read twice in one sentence.
  // Gurgaon and Gurugram are the same city, so a name carrying one should not
  // have the other appended to it.
  const sameCity = (value: string) => value.toLowerCase().replace(/gurugram/g, 'gurgaon');
  const nameHasPlace = [locality, city].some((part) => part && sameCity(name).includes(sameCity(part)));

  // Sentence 1: what it is, who is building it, where.
  let first = descriptor ? `${name} is ${article(descriptor)} ${descriptor} project` : `${name} is a project`;
  if (developer) first += ` by ${developer}`;
  if (place && !nameHasPlace) first += ` in ${place}`;
  first += '.';

  // Sentence 2: the hard numbers, then the registration.
  const scale: string[] = [];
  const landArea = project.landArea?.trim();
  if (landArea) scale.push(`spread across ${landArea}`);
  if (project.numberOfTowers && project.numberOfTowers > 0) {
    scale.push(`${project.numberOfTowers} ${towerLabel(project, project.numberOfTowers)}`);
  }

  const parts = [first];
  if (scale.length) parts.push(`The project is ${scale.join(' with ')}.`);
  // Some RERA IDs are stored with a trailing full stop, which would double up.
  const rera = project.reraId?.trim().replace(/\.+$/, '');
  if (rera) parts.push(`RERA ID: ${rera}.`);

  // One sentence on its own is not a summary; the H1 already says the name.
  return parts.length > 1 ? parts.join(' ') : null;
}
