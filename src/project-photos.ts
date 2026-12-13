const photoPath = import.meta.env.BASE_URL + 'images/projects/';
const portrait = { width: 960, height: 1280 };

function photo(file: string, alt: string, { width, height } = portrait) {
  return { src: photoPath + file, alt, width, height };
}

// Selection IDs trace back to Produccion web. The public filenames describe the images.
export const projectPhotos = {
  '0023': photo(
    'sloped-drywall-ceiling-with-scaffolding.webp',
    'Scaffolding below a sloped ceiling with drywall seams',
    { width: 1280, height: 960 },
  ),
  '0024': photo(
    'kitchen-range-hood-and-light-countertops.jpg',
    'Kitchen with a range hood, light countertops and dark cabinetry',
  ),
  '0025': photo(
    'green-bathroom-with-tub-and-shower-screen.jpg',
    'Bathroom with pale green walls, a bathtub and a glass shower screen',
  ),
  '0026': photo(
    'built-in-tub-and-light-floor-tile.jpg',
    'Built-in bathtub below double windows, with light floor tile',
    { width: 1280, height: 960 },
  ),
  '0031': photo(
    'open-room-with-hardwood-flooring.jpg',
    'Open room with continuous hardwood flooring and recessed lights',
    { width: 1280, height: 904 },
  ),
  '0032': photo(
    'bathroom-with-black-and-white-mosaic.webp',
    'Bathroom with a white bathtub and black-and-white mosaic floor',
  ),
  '0033': photo(
    'arched-window-with-unfinished-drywall.webp',
    'Arched window above scaffolding in a room with exposed drywall seams',
    { width: 1280, height: 960 },
  ),
  '0035': photo(
    'sloped-drywall-ceiling-and-stone-wall.jpg',
    'Drywall seams on a sloped ceiling beside a stone wall',
    { width: 1280, height: 960 },
  ),
  '0039': photo(
    'white-kitchen-cabinets-and-steel-appliances.jpg',
    'White kitchen cabinets with a dark countertop and stainless steel appliances',
    { width: 1280, height: 882 },
  ),
  '0041': photo(
    'light-floor-tile-beside-shower-screen.jpg',
    'Light floor tile and base trim beside a glass shower screen',
  ),
  '0042': photo(
    'windowed-entry-with-hardwood-flooring.jpg',
    'Daylit entry with a front door, tall windows and hardwood flooring',
    { width: 1280, height: 871 },
  ),
  '0044': photo(
    'sliding-glass-shower-and-recessed-niche.jpg',
    'Tiled shower with a sliding glass door and recessed niche',
  ),
  '0045': photo(
    'shower-bench-and-hexagonal-tile.jpg',
    'Tiled shower with a built-in bench and hexagonal mosaic floor',
  ),
  '0048': photo(
    'apron-front-sink-and-tiled-backsplash.jpg',
    'Apron-front sink below a window with a tiled backsplash',
    { width: 1280, height: 960 },
  ),
  '0052': photo(
    'arched-entry-with-staircase.jpg',
    'Entry with an arched front door, a staircase and hardwood flooring',
    { width: 1277, height: 897 },
  ),
  '0053': photo(
    'panoramic-kitchen-window-and-dark-cabinets.jpg',
    'Kitchen with a panoramic window, dark cabinetry and plants on the countertop',
  ),
  '0055': photo(
    'arched-window-with-wood-trim.jpg',
    'Wood trim around an arched window beside unfinished drywall',
  ),
};
