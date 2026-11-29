/**
 * Fills in web images for any location with fewer than MIN_IMAGES images, using Wikimedia Commons
 * (free, no API key, stable URLs). Safe to re-run: locations that already have enough images are skipped.
 *
 *   npm run images:seed            # from the repo root
 *
 * Works on data/locations.csv. To fill images for the live app: export, seed, then re-import:
 *   npm run db:export -- --remote && npm run images:seed && npm run db:import -- --remote --replace
 */
import type { Location } from '@travel/shared';
import { readLocationsCsv, writeLocationsCsv } from './lib/csv-file';

const MIN_IMAGES = 3;
const TARGET_IMAGES = 4;
const USER_AGENT = 'travel-plans-seed/1.0 (personal, non-commercial)';

/** Better search terms for locations whose name alone gives poor results. Keyed by location id. */
const SEARCH_OVERRIDES: Record<string, string[]> = {
  sedona: ['Sedona red rocks', 'Cathedral Rock Sedona'],
  'delta-lake': ['Delta Lake Grand Teton', 'Grand Teton Glacier'],
  'middle-teton': ['Middle Teton', 'Teton Range'],
  'angels-landing': ['Angels Landing Zion', 'Angels Landing'],
  'the-narrows': ['Zion Narrows', 'Virgin River Narrows'],
  'sky-lake': ['Loch Vale Rocky Mountain National Park', 'Sky Pond Colorado'],
  'beartooth-pass': ['Beartooth Highway', 'Beartooth Pass'],
  'great-smoky-mountains-national-park': ['Great Smoky Mountains', 'Smoky Mountains National Park'],
  'mt-leconte': ['Mount Le Conte Tennessee', 'LeConte Lodge', 'Alum Cave Trail'],
  'grand-canyon-national-park': ['Grand Canyon South Rim', 'Grand Canyon'],
  'oregon-coast': ['Oregon Coast', 'Oregon coastline sea stacks'],
  'cannon-beach': ['Cannon Beach Haystack Rock', 'Cannon Beach Oregon'],
  'crater-lake-national-park': ['Crater Lake Oregon', 'Crater Lake'],
  'redwood-national-and-state-parks': ['Redwood National Park', 'Redwood forest California'],
  'yosemite-national-park': ['Yosemite Valley', 'Yosemite National Park'],
  'rae-lakes-loop': ['Rae Lakes', 'Rae Lakes Kings Canyon'],
  'mt-timpanogos': ['Mount Timpanogos', 'Timpanogos'],
  'lake-blanche': ['Lake Blanche Utah', 'Sundial Peak'],
  'bear-lake': ['Bear Lake Utah', 'Bear Lake Garden City'],
  'bonneville-salt-flats': ['Bonneville Salt Flats'],
  'wallowa-mountains': ['Wallowa Mountains', 'Eagle Cap Wilderness'],
  'no-name-lake': ['No Name Lake Broken Top', 'Broken Top Oregon'],
  'mt-hood': ['Mount Hood Trillium Lake', 'Mount Hood'],
  'mt-rainier-national-park': ['Mount Rainier Paradise', 'Mount Rainier'],
  'sawtooth-national-forest': ['Sawtooth Mountains Idaho', 'Sawtooth Wilderness'],
  'glacier-national-park': ['Glacier National Park Montana', 'Going-to-the-Sun Road'],
  'mt-whitney': ['Mount Whitney', 'Mount Whitney Trail'],
  'bear-lakes': ['Bear Lakes Basin Sierra', 'Bear Creek Spire', 'John Muir Wilderness lake'],
  'climb-the-grand-teton': ['Grand Teton summit', 'Grand Teton peak'],
  'sky-pond': ['Sky Pond Colorado', 'Sky Pond Rocky Mountain'],
  'indian-head': ['Lower Ausable Lake', 'Indian Head Adirondacks'],
  'acadia-national-park': ['Acadia National Park', 'Cadillac Mountain'],
  'bar-harbor': ['Bar Harbor Maine', 'Bar Harbor'],
  'banff-national-park': ['Moraine Lake', 'Lake Louise Alberta', 'Banff National Park'],
  'new-zealand-road-trip': ['Aoraki Mount Cook', 'Milford Sound', 'Lake Wanaka'],
  'iceland-road-trip': ['Kirkjufell', 'Skógafoss', 'Jökulsárlón'],
  dolomites: ['Tre Cime di Lavaredo', 'Seceda Dolomites', 'Dolomites'],
  'alta-via-1': ['Alta Via 1 Dolomites', 'Lago di Braies', 'Rifugio Lagazuoi'],
  'lake-como': ['Lake Como Bellagio', 'Varenna Lake Como'],
  'tour-du-mont-blanc': ['Tour du Mont Blanc', 'Val Ferret Mont Blanc', 'Mont Blanc massif'],
  'greek-islands': ['Santorini Oia', 'Milos Greece', 'Mykonos'],
  'portugal-and-madeira': ['Pico do Arieiro', 'Madeira levada', 'Lisbon Alfama'],
  'lofoten-islands': ['Reine Lofoten', 'Lofoten', 'Hamnøy'],
  'jasper-national-park': ['Maligne Lake', 'Jasper National Park'],
  'yoho-national-park': ['Emerald Lake Yoho', 'Lake O\'Hara', 'Takakkaw Falls'],
  'kenai-fjords-national-park': ['Kenai Fjords', 'Exit Glacier'],
  'gates-of-the-arctic-national-park': ['Gates of the Arctic National Park', 'Brooks Range'],
  'torngat-mountains-national-park': ['Torngat Mountains', 'Torngat'],
  'auyuittuq-national-park': ['Auyuittuq', 'Mount Thor Baffin', 'Akshayuk Pass'],
  'gros-morne-national-park': ['Western Brook Pond', 'Gros Morne'],
  'grand-canyon-rim-to-rim': ['North Kaibab Trail', 'South Kaibab Trail', 'Phantom Ranch'],
  'mt-sneffels': ['Mount Sneffels', 'Yankee Boy Basin'],
  'maroon-bells': ['Maroon Bells', 'Maroon Lake'],
  'annapurna-base-camp': ['Annapurna Base Camp', 'Annapurna Sanctuary', 'Machapuchare'],
  'swiss-alps': ['Matterhorn Zermatt', 'Lauterbrunnen', 'Jungfrau'],
  'croatian-coast': ['Dubrovnik old town', 'Hvar', 'Croatia coast'],
  'volcan-de-fuego': ['Volcán de Fuego', 'Acatenango', 'Volcan de Fuego eruption'],
  patagonia: ['Torres del Paine', 'Cuernos del Paine'],
  'tombstone-territorial-park': ['Tombstone Territorial Park', 'Tombstone Mountain Yukon'],
  'kootenay-national-park': ['Kootenay National Park', 'Marble Canyon Kootenay'],
  'kananaskis-country': ['Kananaskis', 'Kananaskis Lakes'],
  'mt-robson': ['Mount Robson', 'Berg Lake'],
  'mt-assiniboine': ['Mount Assiniboine', 'Lake Magog'],
};

/** Titles that are almost never good scenery photos. */
const SKIP_TITLE = /map|logo|sign|diagram|chart|plan|seal|flag|poster|stamp|coat of arms|\.svg|\.pdf|\.tif/i;

interface CommonsPage {
  title: string;
  imageinfo?: { mime: string; width: number; height: number; thumburl?: string }[];
}

async function searchCommons(query: string): Promise<string[]> {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    generator: 'search',
    gsrnamespace: '6',
    gsrlimit: '25',
    gsrsearch: `${query} filetype:bitmap`,
    prop: 'imageinfo',
    iiprop: 'url|size|mime',
    iiurlwidth: '1280',
  });
  let res: Response;
  for (let attempt = 0; ; attempt++) {
    res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers: { 'User-Agent': USER_AGENT } });
    if (res.status !== 429 || attempt >= 5) break;
    // Rate limited: wait (Retry-After if given, else exponential backoff) and try again.
    const waitSeconds = Number(res.headers.get('retry-after')) || 5 * 2 ** attempt;
    console.log(`  rate limited, waiting ${waitSeconds}s…`);
    await new Promise((r) => setTimeout(r, waitSeconds * 1000));
  }
  if (!res.ok) throw new Error(`Commons search failed (${res.status}) for "${query}"`);
  const json = (await res.json()) as { query?: { pages?: Record<string, CommonsPage & { index: number }> } };
  const pages = Object.values(json.query?.pages ?? {}).sort((a, b) => a.index - b.index);

  return pages
    .filter((p) => {
      const info = p.imageinfo?.[0];
      return (
        info?.thumburl &&
        info.mime === 'image/jpeg' &&
        info.width >= 1200 &&
        info.width > info.height && // landscape photos crop best in cards
        !SKIP_TITLE.test(p.title)
      );
    })
    .map((p) => p.imageinfo![0].thumburl!.split('?')[0]);
}

async function findImages(location: Location): Promise<string[]> {
  const queries = SEARCH_OVERRIDES[location.id] ?? [location.name, `${location.name} ${location.region}`];
  const found = new Set(location.images);
  for (const query of queries) {
    for (const url of await searchCommons(query)) {
      found.add(url);
      if (found.size >= TARGET_IMAGES) return [...found];
    }
  }
  return [...found];
}

async function main() {
  const locations = readLocationsCsv();
  const needImages = locations.filter((l) => l.images.length < MIN_IMAGES);
  console.log(`${needImages.length} of ${locations.length} locations need images`);

  const shortfalls: string[] = [];
  for (const location of needImages) {
    try {
      const images = await findImages(location);
      location.images = images;
      writeLocationsCsv(locations); // save as we go, so an interrupted run keeps its progress
      console.log(`${images.length >= MIN_IMAGES ? '✓' : '!'} ${location.name}: ${images.length} images`);
      if (images.length < MIN_IMAGES) shortfalls.push(location.name);
    } catch (err) {
      console.error(`✗ ${location.name}: ${(err as Error).message}`);
      shortfalls.push(location.name);
    }
    await new Promise((r) => setTimeout(r, 1500)); // be polite to the Commons API
  }

  if (shortfalls.length) {
    console.log(`\nNeeds manual images (fewer than ${MIN_IMAGES}): ${shortfalls.join(', ')}`);
  }
}

main();
