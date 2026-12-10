const photoPath = import.meta.env.BASE_URL + 'images/projects/';
const portrait = { width: 960, height: 1280 };

function photo(file: string, alt: string, { width, height } = portrait) {
  return { src: photoPath + file, alt, width, height };
}

export const projectPhotos = {
  '0023': photo('0023-paneles-de-yeso-y-andamio.jpg', 'Scaffolding below a sloped ceiling with drywall seams', { width: 1280, height: 960 }),
  '0024': photo('0024-cocina-con-campana-y-encimeras-claras.jpg', 'Kitchen with a range hood, light countertops and dark cabinetry'),
  '0025': photo('0025-vista-general-con-tina-y-mampara.jpg', 'Bathroom with pale green walls, a bathtub and a glass shower screen'),
  '0026': photo('0026-tina-empotrada-y-piso-claro.jpg', 'Built-in bathtub below double windows, with light floor tile', { width: 1280, height: 960 }),
  '0031': photo('0031-estancia-amplia-con-piso-de-madera.jpg', 'Open room with continuous hardwood flooring and recessed lights', { width: 1280, height: 904 }),
  '0032': photo('0032-vista-general-con-mosaico-bicolor.jpg', 'Bathroom with a white bathtub and black-and-white mosaic floor'),
  '0033': photo('0033-ventana-en-arco-y-paneles-de-yeso.jpg', 'Arched window above scaffolding in a room with exposed drywall seams', { width: 1280, height: 960 }),
  '0035': photo('0035-juntas-de-yeso-y-muro-de-piedra.jpg', 'Drywall seams on a sloped ceiling beside a stone wall', { width: 1280, height: 960 }),
  '0039': photo('0039-vista-frontal-de-gabinetes-y-electrodomesticos.jpg', 'White kitchen cabinets with a dark countertop and stainless steel appliances', { width: 1280, height: 882 }),
  '0041': photo('0041-detalle-de-revestimiento-junto-a-mampara.jpg', 'Light floor tile and base trim beside a glass shower screen'),
  '0042': photo('0042-entrada-con-ventanales-y-piso-de-madera.jpg', 'Daylit entry with a front door, tall windows and hardwood flooring', { width: 1280, height: 871 }),
  '0044': photo('0044-ducha-corredera-con-nicho.jpg', 'Tiled shower with a sliding glass door and recessed niche'),
  '0045': photo('0045-ducha-con-banco-y-piso-hexagonal.jpg', 'Tiled shower with a built-in bench and hexagonal mosaic floor'),
  '0048': photo('0048-fregadero-frontal-y-salpicadero.jpg', 'Apron-front sink below a window with a tiled backsplash', { width: 1280, height: 960 }),
  '0052': photo('0052-entrada-con-escalera-y-piso-de-madera.jpg', 'Entry with an arched front door, a staircase and hardwood flooring', { width: 1277, height: 897 }),
  '0053': photo('0053-ventana-panoramica-y-carpinteria-oscura.jpg', 'Kitchen with a panoramic window, dark cabinetry and plants on the countertop'),
  '0055': photo('0055-detalle-de-ventana-en-arco-con-madera.jpg', 'Wood trim around an arched window beside unfinished drywall'),
};
