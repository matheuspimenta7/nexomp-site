// Contornos da logo Lupo (viewBox 0 0 2000 512). Os dois primeiros são o "L" de dois fios.
export const L_DENTRO = 'M324.3 328.8C257.8 328.6 202.9 281.9 202.9 221V.2h-91.3V221c-.4 108 96.7 190 210.7 190.1h101.9l.1-82.2z';
export const L_FORA = 'M424.3 475H323C171.500 475 41.900 366.700 41.100 223.500L41.100 0H0v221.900C0 387 148.700 512 323 512h101.300z';
export const LETRAS = 'M933.5 0h-91.800l.1 272.600c-.9 37.300-21.400 56.500-61.600 56.400h-61.500c-41.300 0-61.900-17.700-62-56.500L656.600 0h-91.200l.1 280.600c1 88 41.900 130.500 123.400 130.500H811c80.400.1 121.300-43.400 122.700-130.400zM1508.100 137.700C1508.100 48.500 1467.400.1 1386.300.1h-152.100c-80.600-.1-120.400 42.500-121.600 130.100l-.1 194.800v86.300l91.800-.2V276.100h181.900c81.700 0 121.900-46.600 121.900-138.400M1355.900 193.900l-151.600.2v-56.500c.2-38.900 19.700-55.400 60.800-55.300h90.900c30.100 0 60.100 16.700 60.100 55.300 0 41.500-19.300 56.400-60.200 56.300M2000 130.400C1999.900 40.600 1958.900.1 1876.600.1h-122.200c-80.600-.2-122.600 42.900-122.600 130.500v150.100c0 88.100 42.400 130.200 123.900 130.200h122.200c80.300.2 122.100-43 122.100-130.100zM1847.200 329h-61.600c-41.300 0-61.900-17.800-62-56.600l.1-133.700c.1-38.900 20.800-56.400 61.600-56.400h61.400c40.500 0 62.400 18.900 62.400 56.600v133.900c0 37.300-21.700 56.400-61.900 56.200';
export const LOGO_SVG = `<svg viewBox="0 0 2000 512" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="${L_FORA}"/><path d="${L_DENTRO}"/><path d="${LETRAS}"/></svg>`;

/** Desenha a logo em branco sobre preto: é o "gabarito" que a malha usa para trocar a cor do ponto. */
export function gabarito(largura = 1024): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = largura; c.height = Math.round(largura * 512 / 2000);
  const x = c.getContext('2d')!;
  x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height);
  x.scale(largura / 2000, largura / 2000);
  x.fillStyle = '#fff';
  for (const d of [L_FORA, L_DENTRO, LETRAS]) x.fill(new Path2D(d), 'evenodd');
  return c;
}
