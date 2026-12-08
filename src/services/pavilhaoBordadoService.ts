/**
 * MOTOR ARTESANAL DE BORDADO E ARTESANATO DE PAVILHÕES (SAMBAFOOT)
 *
 * Converte a imagem do pavilhão/bandeira enviada pelo jogador em uma versão
 * estilizada de bordado e artesanato carnavalesco (HTML5 Canvas 2D),
 * preservando integralmente as cores, brasões e identidade da agremiação.
 */

export type PavilhaoCraftStyle =
  | 'bordado_cetim'
  | 'ponto_cruz'
  | 'aplique_feltro'
  | 'bordado_paete';

export interface PavilhaoCraftOptions {
  style: PavilhaoCraftStyle;
  fitMode: 'contain' | 'cover';
  intensity: number; // 1 (sutil) a 3 (alto relevo)
  goldFringe: boolean;
  clothWave: boolean;
  goldOutline: boolean;
  schoolPrimaryColor?: string;
  schoolSecondaryColor?: string;
  schoolAccentColor?: string;
}

export interface PavilhaoCraftResult {
  originalDataUrl: string;
  embroideredDataUrl: string;
}

export const PAVILHAO_CRAFT_STYLES: Array<{
  id: PavilhaoCraftStyle;
  name: string;
  badge: string;
  description: string;
}> = [
  {
    id: 'bordado_cetim',
    name: 'Bordado de Ateliê',
    badge: 'Cetim & Fio de Ouro',
    description:
      'Pontos de cetim direcionais em alto-relevo, textura de seda brilhante, contorno em cordonê dourado e franjas de passamanaria.'
  },
  {
    id: 'ponto_cruz',
    name: 'Ponto Cruz Artesanal',
    badge: 'Linho & Etamine',
    description:
      'Trama artesanal em ponto cruz sobre tecido de linho tramado, com costura caseada nas bordas e acabamento rústico.'
  },
  {
    id: 'aplique_feltro',
    name: 'Feltro & Patchwork',
    badge: 'Artesanato Popular',
    description:
      'Recortes de feltro aveludado com relevo suave, pespontos aparentes à mão e textura fibrosa de barracão de comunidade.'
  },
  {
    id: 'bordado_paete',
    name: 'Pavilhão de Luxo',
    badge: 'Paetês & Canutilhos',
    description:
      'Malha de paetês costurados à mão com brilhos especulares, miçangas cintilantes e galão metálico de Sapucaí.'
  }
];

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function hexToRgb(hex: string): [number, number, number] {
  const cleaned = (hex || '#1e293b').replace('#', '').trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [30, 41, 59];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

/**
 * Carrega um dataURL / URL em um HTMLImageElement
 */
export function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Não foi possível decodificar a imagem do pavilhão.'));
    img.src = src;
  });
}

/**
 * Lê um arquivo enviado pelo usuário como Data URL
 */
export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Falha ao ler o arquivo de imagem.'));
      }
    };
    reader.onerror = () => reject(new Error('Erro ao ler o arquivo selecionado.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Prepara a imagem original otimizada em proporção 3:2 (pavilhão oficial)
 */
function renderNormalizedOriginal(
  img: HTMLImageElement,
  width: number,
  height: number,
  fitMode: 'contain' | 'cover',
  bgHex: string
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.fillStyle = bgHex || '#0f172a';
  ctx.fillRect(0, 0, width, height);

  const imgRatio = img.width / Math.max(1, img.height);
  const targetRatio = width / height;

  let drawW = width;
  let drawH = height;
  let offsetX = 0;
  let offsetY = 0;

  if (fitMode === 'cover') {
    if (imgRatio > targetRatio) {
      drawH = height;
      drawW = height * imgRatio;
      offsetX = (width - drawW) / 2;
    } else {
      drawW = width;
      drawH = width / imgRatio;
      offsetY = (height - drawH) / 2;
    }
  } else {
    if (imgRatio > targetRatio) {
      drawW = width;
      drawH = width / imgRatio;
      offsetY = (height - drawH) / 2;
    } else {
      drawH = height;
      drawW = height * imgRatio;
      offsetX = (width - drawW) / 2;
    }
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  return canvas;
}

/**
 * Calcula mapa de bordas (magnitude e ângulo Sobel) para guiar a direção dos pontos de bordado
 */
function computeSobelField(
  data: Uint8ClampedArray,
  width: number,
  height: number
): { mag: Float32Array; angle: Float32Array; lum: Float32Array } {
  const len = width * height;
  const lum = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const p = i * 4;
    lum[i] = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
  }

  const mag = new Float32Array(len);
  const angle = new Float32Array(len);

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      const gx =
        -lum[i - width - 1] +
        lum[i - width + 1] -
        2 * lum[i - 1] +
        2 * lum[i + 1] -
        lum[i + width - 1] +
        lum[i + width + 1];
      const gy =
        -lum[i - width - 1] -
        2 * lum[i - width] -
        lum[i - width + 1] +
        lum[i + width - 1] +
        2 * lum[i + width] +
        lum[i + width + 1];

      mag[i] = Math.sqrt(gx * gx + gy * gy);
      angle[i] = Math.atan2(gy, gx);
    }
  }

  return { mag, angle, lum };
}

/**
 * Estilo 1: Bordado de Ateliê (Cetim & Fio de Ouro)
 */
function applySatinEmbroidery(
  ctx: CanvasRenderingContext2D,
  srcData: ImageData,
  innerX: number,
  innerY: number,
  innerW: number,
  innerH: number,
  intensity: number,
  goldOutline: boolean
) {
  const { data } = srcData;
  const { mag, angle } = computeSobelField(data, innerW, innerH);
  const out = ctx.createImageData(innerW, innerH);
  const dst = out.data;

  const stitchAmp = 14 + intensity * 9; // força do relevo dos fios
  const bevelAmp = 0.22 + intensity * 0.12;

  for (let y = 0; y < innerH; y++) {
    for (let x = 0; x < innerW; x++) {
      const idx = y * innerW + x;
      const p = idx * 4;

      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      // Direção local da linha de bordado (padrão diagonal 35° que acompanha contornos)
      const edgeStrength = Math.min(1, mag[idx] / 120);
      const localTheta =
        edgeStrength > 0.25 ? angle[idx] + Math.PI / 2 : 0.62; // ~35 deg diagonal satin stitch

      const cosT = Math.cos(localTheta);
      const sinT = Math.sin(localTheta);

      // Coordenadas ao longo e perpendicular ao fio de cetim
      const along = x * cosT + y * sinT;
      const across = -x * sinT + y * cosT;

      // Oscilação fina de fios paralelos (ponto cheio / satin stitch)
      const threadRidges = Math.sin(across * 1.95);
      // Quebra periódica do ponto de bordado (comprimento do ponto ~11px)
      const stitchSegment = Math.sin(along * 0.52 + Math.floor(across * 0.35) * 1.7);
      // Trama sutil do tecido cetim de fundo
      const twill = Math.sin((x + y) * 1.15) * 0.28 + Math.sin((x - y) * 1.15) * 0.14;

      // Brilho especular de fio de seda + relevo direcional
      const relief = threadRidges * stitchAmp + stitchSegment * (stitchAmp * 0.32) + twill * 6;

      // Realce de volume nas bordas das formas bordadas (efeito alto-relevo)
      const gradLight =
        x > 0 && y > 0
          ? (0.299 * (r - data[p - 4]) +
              0.587 * (g - data[p - 3]) +
              0.114 * (b - data[p - 2])) *
            bevelAmp
          : 0;

      // Saturação suave para cores vibrantes de fio de seda
      const avg = (r + g + b) / 3;
      const satBoost = 1.14;
      let nr = avg + (r - avg) * satBoost + relief + gradLight;
      let ng = avg + (g - avg) * satBoost + relief + gradLight;
      let nb = avg + (b - avg) * satBoost + relief + gradLight;

      // Cordonê metálico dourado nos contornos de alto contraste
      if (goldOutline && mag[idx] > 105 - intensity * 12) {
        const goldMix = Math.min(0.72, (mag[idx] - (90 - intensity * 10)) / 180);
        const cordSparkle = 0.85 + 0.28 * Math.sin(along * 1.6);
        const gr = 242 * cordSparkle;
        const gg = 198 * cordSparkle;
        const gb = 82 * cordSparkle;
        nr = nr * (1 - goldMix) + gr * goldMix;
        ng = ng * (1 - goldMix) + gg * goldMix;
        nb = nb * (1 - goldMix) + gb * goldMix;
      }

      dst[p] = clamp(nr, 0, 255);
      dst[p + 1] = clamp(ng, 0, 255);
      dst[p + 2] = clamp(nb, 0, 255);
      dst[p + 3] = 255;
    }
  }

  ctx.putImageData(out, innerX, innerY);

  // Micro-pontos direcionais brilhantes por cima para sensação tátil de bordado real
  ctx.save();
  ctx.beginPath();
  ctx.rect(innerX, innerY, innerW, innerH);
  ctx.clip();
  ctx.lineCap = 'round';
  const step = intensity >= 3 ? 6 : 7;
  for (let y = 3; y < innerH - 3; y += step) {
    for (let x = 3; x < innerW - 3; x += step) {
      const idx = y * innerW + x;
      const p = idx * 4;
      const m = mag[idx];
      if (m < 42) continue;

      const theta = angle[idx] + Math.PI / 2;
      const len = 3.2 + intensity * 0.7;
      const dx = Math.cos(theta) * len;
      const dy = Math.sin(theta) * len;

      const r = clamp(data[p] + 35, 0, 255);
      const g = clamp(data[p + 1] + 35, 0, 255);
      const b = clamp(data[p + 2] + 35, 0, 255);

      ctx.strokeStyle =
        goldOutline && m > 125
          ? 'rgba(251, 211, 95, 0.55)'
          : `rgba(${r}, ${g}, ${b}, 0.42)`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(innerX + x - dx * 0.5, innerY + y - dy * 0.5);
      ctx.lineTo(innerX + x + dx * 0.5, innerY + y + dy * 0.5);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Estilo 2: Ponto Cruz Artesanal (Etamine / Linho)
 */
function applyCrossStitchCraft(
  ctx: CanvasRenderingContext2D,
  srcData: ImageData,
  innerX: number,
  innerY: number,
  innerW: number,
  innerH: number,
  intensity: number
) {
  const { data } = srcData;
  const cell = intensity === 1 ? 5 : intensity === 2 ? 6 : 7;

  // Base de tecido etamine/linho bege natural com micro-trama
  ctx.save();
  ctx.fillStyle = '#e7dcc8';
  ctx.fillRect(innerX, innerY, innerW, innerH);

  // Linhas sutis da trama do etamine
  ctx.strokeStyle = 'rgba(120, 102, 76, 0.22)';
  ctx.lineWidth = 0.7;
  for (let x = innerX; x <= innerX + innerW; x += cell) {
    ctx.beginPath();
    ctx.moveTo(x, innerY);
    ctx.lineTo(x, innerY + innerH);
    ctx.stroke();
  }
  for (let y = innerY; y <= innerY + innerH; y += cell) {
    ctx.beginPath();
    ctx.moveTo(innerX, y);
    ctx.lineTo(innerX + innerW, y);
    ctx.stroke();
  }

  ctx.lineCap = 'round';
  const strokeW = Math.max(1.4, cell * 0.34);

  for (let cy = 0; cy < innerH; cy += cell) {
    for (let cx = 0; cx < innerW; cx += cell) {
      let rSum = 0;
      let gSum = 0;
      let bSum = 0;
      let count = 0;

      const maxY = Math.min(innerH, cy + cell);
      const maxX = Math.min(innerW, cx + cell);
      for (let y = cy; y < maxY; y++) {
        for (let x = cx; x < maxX; x++) {
          const p = (y * innerW + x) * 4;
          rSum += data[p];
          gSum += data[p + 1];
          bSum += data[p + 2];
          count++;
        }
      }

      if (count === 0) continue;
      // Quantização suave de paleta de linhas de meada (DMC / Anchor)
      const r = Math.round(rSum / count / 10) * 10;
      const g = Math.round(gSum / count / 10) * 10;
      const b = Math.round(bSum / count / 10) * 10;

      const x0 = innerX + cx + 0.9;
      const y0 = innerY + cy + 0.9;
      const x1 = innerX + cx + cell - 0.9;
      const y1 = innerY + cy + cell - 0.9;

      // Sombra sutil do fio sob o ponto
      ctx.strokeStyle = 'rgba(15, 10, 5, 0.28)';
      ctx.lineWidth = strokeW + 0.5;
      ctx.beginPath();
      ctx.moveTo(x0 + 0.5, y0 + 0.6);
      ctx.lineTo(x1 + 0.5, y1 + 0.6);
      ctx.stroke();

      // Perna inferior do X (\) levemente mais escura
      ctx.strokeStyle = `rgb(${clamp(r - 22, 0, 255)}, ${clamp(g - 22, 0, 255)}, ${clamp(b - 22, 0, 255)})`;
      ctx.lineWidth = strokeW;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      // Perna superior do X (/) com brilho da linha de algodão
      ctx.strokeStyle = `rgb(${clamp(r + 16, 0, 255)}, ${clamp(g + 16, 0, 255)}, ${clamp(b + 16, 0, 255)})`;
      ctx.lineWidth = strokeW;
      ctx.beginPath();
      ctx.moveTo(x1, y0);
      ctx.lineTo(x0, y1);
      ctx.stroke();

      // Micro ponto de luz no cruzamento central do X
      ctx.fillStyle = `rgba(${clamp(r + 58, 0, 255)}, ${clamp(g + 58, 0, 255)}, ${clamp(b + 58, 0, 255)}, 0.45)`;
      ctx.fillRect(innerX + cx + cell * 0.42, innerY + cy + cell * 0.42, 1.3, 1.3);
    }
  }
  ctx.restore();
}

/**
 * Estilo 3: Aplique de Feltro & Patchwork (Artesanato Popular)
 */
function applyFeltPatchworkCraft(
  ctx: CanvasRenderingContext2D,
  srcData: ImageData,
  innerX: number,
  innerY: number,
  innerW: number,
  innerH: number,
  intensity: number,
  goldOutline: boolean
) {
  const { data } = srcData;
  const { mag, angle } = computeSobelField(data, innerW, innerH);
  const out = ctx.createImageData(innerW, innerH);
  const dst = out.data;

  // Posterização suave de cores como recortes de feltro artesanal + textura fibrosa
  const levels = intensity === 1 ? 10 : intensity === 2 ? 7 : 5;
  const stepColor = 255 / levels;

  for (let y = 0; y < innerH; y++) {
    for (let x = 0; x < innerW; x++) {
      const idx = y * innerW + x;
      const p = idx * 4;

      // Suavização 3x3 rápida para aparência de feltro macio
      let qr = Math.round(data[p] / stepColor) * stepColor;
      let qg = Math.round(data[p + 1] / stepColor) * stepColor;
      let qb = Math.round(data[p + 2] / stepColor) * stepColor;

      // Textura de lã / feltro determinística (hash espacial)
      const h1 = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      const noise = (h1 - Math.floor(h1) - 0.5) * (16 + intensity * 6);
      const fiber =
        Math.sin(x * 0.65 + Math.sin(y * 0.4) * 2.5) * 4.5 +
        Math.cos(y * 0.72 + Math.cos(x * 0.35) * 2.5) * 4.5;

      // Sombra de borda de recorte do aplique
      const edgeShadow = mag[idx] > 75 ? -Math.min(48, (mag[idx] - 70) * 0.35) : 0;

      // Leve aquecimento artesanal
      qr = clamp(qr * 0.96 + 8 + noise + fiber + edgeShadow, 0, 255);
      qg = clamp(qg * 0.96 + 5 + noise + fiber + edgeShadow, 0, 255);
      qb = clamp(qb * 0.94 + 2 + noise + fiber + edgeShadow, 0, 255);

      dst[p] = qr;
      dst[p + 1] = qg;
      dst[p + 2] = qb;
      dst[p + 3] = 255;
    }
  }

  ctx.putImageData(out, innerX, innerY);

  // Pespontos costurados à mão acompanhando as bordas dos recortes de feltro
  ctx.save();
  ctx.beginPath();
  ctx.rect(innerX, innerY, innerW, innerH);
  ctx.clip();
  ctx.lineCap = 'round';
  const stitchGap = 8;
  for (let y = 5; y < innerH - 5; y += stitchGap) {
    for (let x = 5; x < innerW - 5; x += stitchGap) {
      const idx = y * innerW + x;
      if (mag[idx] < 95) continue;

      const theta = angle[idx] + Math.PI / 2;
      const dx = Math.cos(theta) * 3.8;
      const dy = Math.sin(theta) * 3.8;

      ctx.strokeStyle = goldOutline ? 'rgba(253, 224, 120, 0.85)' : 'rgba(255, 250, 240, 0.82)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(innerX + x - dx * 0.5, innerY + y - dy * 0.5);
      ctx.lineTo(innerX + x + dx * 0.5, innerY + y + dy * 0.5);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Estilo 4: Pavilhão de Luxo (Paetês & Canutilhos)
 */
function applySequinLuxuryCraft(
  ctx: CanvasRenderingContext2D,
  srcData: ImageData,
  innerX: number,
  innerY: number,
  innerW: number,
  innerH: number,
  intensity: number
) {
  const { data } = srcData;
  const radius = intensity === 1 ? 2.8 : intensity === 2 ? 3.3 : 3.9;
  const dxStep = radius * 1.82;
  const dyStep = radius * 1.68;

  // Fundo de veludo escuro sob a malha de paetês
  ctx.save();
  ctx.fillStyle = '#09090f';
  ctx.fillRect(innerX, innerY, innerW, innerH);

  let row = 0;
  for (let cy = radius; cy < innerH + radius; cy += dyStep) {
    const rowOffset = (row % 2) * (dxStep * 0.5);
    for (let cx = rowOffset; cx < innerW + radius; cx += dxStep) {
      const sx = clamp(Math.floor(cx), 0, innerW - 1);
      const sy = clamp(Math.floor(cy), 0, innerH - 1);
      const p = (sy * innerW + sx) * 4;

      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      // Pequena variação determinística de inclinação de cada paetê na luz da Sapucaí
      const hash = Math.sin(sx * 19.19 + sy * 47.73) * 43758.5453;
      const tilt = hash - Math.floor(hash);
      const sparkleBoost = tilt > 0.86 ? 68 : tilt > 0.65 ? 24 : -10;

      const pr = clamp(r + sparkleBoost, 0, 255);
      const pg = clamp(g + sparkleBoost, 0, 255);
      const pb = clamp(b + sparkleBoost, 0, 255);

      const xPos = innerX + cx;
      const yPos = innerY + cy;

      // Disco metálico do paetê com gradiente especular
      const grad = ctx.createRadialGradient(
        xPos - radius * 0.35,
        yPos - radius * 0.35,
        radius * 0.1,
        xPos,
        yPos,
        radius
      );
      grad.addColorStop(0, `rgb(${clamp(pr + 70, 0, 255)}, ${clamp(pg + 70, 0, 255)}, ${clamp(pb + 70, 0, 255)})`);
      grad.addColorStop(0.55, `rgb(${pr}, ${pg}, ${pb})`);
      grad.addColorStop(1, `rgb(${clamp(r - 55, 0, 255)}, ${clamp(g - 55, 0, 255)}, ${clamp(b - 55, 0, 255)})`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(xPos, yPos, radius, 0, Math.PI * 2);
      ctx.fill();

      // Furo central de costura do paetê
      ctx.fillStyle = 'rgba(10, 10, 18, 0.55)';
      ctx.beginPath();
      ctx.arc(xPos, yPos, Math.max(0.55, radius * 0.18), 0, Math.PI * 2);
      ctx.fill();

      // Estrela sutil de reflexo nos paetês mais iluminados
      if (tilt > 0.955) {
        ctx.strokeStyle = 'rgba(255, 252, 230, 0.85)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(xPos - radius * 1.1, yPos);
        ctx.lineTo(xPos + radius * 1.1, yPos);
        ctx.moveTo(xPos, yPos - radius * 1.1);
        ctx.lineTo(xPos, yPos + radius * 1.1);
        ctx.stroke();
      }
    }
    row++;
  }
  ctx.restore();
}

/**
 * Aplica ondulação realista de tecido de pavilhão desfilando ao vento (luz e sombra)
 */
function applyClothWaveShading(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  // Ondas diagonais suaves simulando o giro da Porta-Bandeira
  const grad = ctx.createLinearGradient(x, y, x + w, y + h * 0.35);
  grad.addColorStop(0.0, 'rgba(0, 0, 0, 0.22)');
  grad.addColorStop(0.14, 'rgba(255, 255, 255, 0.13)');
  grad.addColorStop(0.32, 'rgba(0, 0, 0, 0.14)');
  grad.addColorStop(0.52, 'rgba(255, 255, 255, 0.16)');
  grad.addColorStop(0.72, 'rgba(0, 0, 0, 0.15)');
  grad.addColorStop(0.88, 'rgba(255, 255, 255, 0.11)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.20)');

  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);

  // Vinheta suave de profundidade de bordado
  const rad = ctx.createRadialGradient(
    x + w * 0.5,
    y + h * 0.5,
    w * 0.22,
    x + w * 0.5,
    y + h * 0.5,
    w * 0.68
  );
  rad.addColorStop(0, 'rgba(255, 255, 255, 0.04)');
  rad.addColorStop(1, 'rgba(0, 0, 0, 0.22)');
  ctx.fillStyle = rad;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

/**
 * Desenha galão bordado, costura caseada, bainha do mastro e franjas douradas de passamanaria
 */
function drawCraftBorderAndFringes(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  innerX: number,
  innerY: number,
  innerW: number,
  innerH: number,
  style: PavilhaoCraftStyle,
  goldFringe: boolean,
  accentHex?: string
) {
  ctx.save();

  // 1. Franjas douradas de passamanaria (nas bordas superior, direita e inferior como pavilhão oficial)
  if (goldFringe) {
    const fringeLen = Math.max(10, innerY - 2);
    ctx.lineCap = 'round';

    // Franja superior
    for (let x = innerX; x <= innerX + innerW; x += 3.2) {
      const shade = (Math.sin(x * 0.9) + 1) * 0.5;
      ctx.strokeStyle =
        shade > 0.55
          ? 'rgba(250, 204, 21, 0.92)'
          : shade > 0.25
          ? 'rgba(217, 155, 24, 0.92)'
          : 'rgba(161, 98, 7, 0.92)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x, innerY + 1);
      ctx.lineTo(x + Math.sin(x * 0.25) * 1.4, Math.max(2, innerY - fringeLen));
      ctx.stroke();
    }

    // Franja inferior
    for (let x = innerX; x <= innerX + innerW; x += 3.2) {
      const shade = (Math.cos(x * 0.85) + 1) * 0.5;
      ctx.strokeStyle =
        shade > 0.55
          ? 'rgba(250, 204, 21, 0.95)'
          : shade > 0.25
          ? 'rgba(217, 155, 24, 0.95)'
          : 'rgba(161, 98, 7, 0.95)';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(x, innerY + innerH - 1);
      ctx.lineTo(x + Math.sin(x * 0.3) * 1.5, Math.min(height - 2, innerY + innerH + fringeLen));
      ctx.stroke();
    }

    // Franja direita (ponta solta do pavilhão)
    for (let y = innerY; y <= innerY + innerH; y += 3.2) {
      const shade = (Math.sin(y * 0.9) + 1) * 0.5;
      ctx.strokeStyle =
        shade > 0.55
          ? 'rgba(250, 204, 21, 0.95)'
          : shade > 0.25
          ? 'rgba(217, 155, 24, 0.95)'
          : 'rgba(161, 98, 7, 0.95)';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(innerX + innerW - 1, y);
      ctx.lineTo(Math.min(width - 2, innerX + innerW + fringeLen), y + Math.cos(y * 0.28) * 1.6);
      ctx.stroke();
    }
  }

  // 2. Bainha lateral esquerda (encaixe do mastro de Porta-Bandeira)
  const sleeveGrad = ctx.createLinearGradient(innerX - 10, 0, innerX + 12, 0);
  sleeveGrad.addColorStop(0, 'rgba(20, 14, 8, 0.85)');
  sleeveGrad.addColorStop(0.4, 'rgba(245, 196, 66, 0.75)');
  sleeveGrad.addColorStop(0.75, 'rgba(146, 94, 16, 0.7)');
  sleeveGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sleeveGrad;
  ctx.fillRect(Math.max(0, innerX - 8), innerY, 18, innerH);

  // 3. Galão bordado dourado / costura caseada em volta de todo o retângulo do pavilhão
  const [ar, ag, ab] = hexToRgb(accentHex || '#f59e0b');
  const borderColor =
    style === 'aplique_feltro'
      ? `rgba(${ar}, ${ag}, ${ab}, 0.9)`
      : 'rgba(245, 198, 68, 0.95)';

  // Moldura de galão metálico
  ctx.strokeStyle = 'rgba(92, 54, 8, 0.85)';
  ctx.lineWidth = 6;
  ctx.strokeRect(innerX + 2, innerY + 2, innerW - 4, innerH - 4);

  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 3.2;
  ctx.strokeRect(innerX + 2, innerY + 2, innerW - 4, innerH - 4);

  // Costura pespontada interna (ponto de bordado)
  ctx.strokeStyle =
    style === 'ponto_cruz'
      ? 'rgba(255, 248, 225, 0.9)'
      : 'rgba(255, 244, 184, 0.85)';
  ctx.lineWidth = 1.4;
  ctx.setLineDash(style === 'aplique_feltro' ? [6, 5] : [4, 3]);
  ctx.strokeRect(innerX + 7, innerY + 7, innerW - 14, innerH - 14);
  ctx.setLineDash([]);

  ctx.restore();
}

/**
 * Gera a versão original normalizada e a versão estilo bordado/artesanato do pavilhão
 */
export async function generateCraftedPavilhao(
  sourceDataUrl: string,
  options: PavilhaoCraftOptions
): Promise<PavilhaoCraftResult> {
  const img = await loadImageElement(sourceDataUrl);

  const width = 720;
  const height = 480;

  // 1. Original normalizado (proporção oficial 3:2)
  const originalCanvas = renderNormalizedOriginal(
    img,
    width,
    height,
    options.fitMode,
    options.schoolPrimaryColor || '#0f172a'
  );
  const originalDataUrl = originalCanvas.toDataURL('image/jpeg', 0.9);

  // 2. Versão Bordado / Artesanato
  const craftCanvas = document.createElement('canvas');
  craftCanvas.width = width;
  craftCanvas.height = height;
  const ctx = craftCanvas.getContext('2d');
  if (!ctx) {
    return { originalDataUrl, embroideredDataUrl: originalDataUrl };
  }

  // Fundo escuro elegante para destacar as franjas douradas nas bordas
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, width, height);

  const margin = options.goldFringe ? 16 : 6;
  const innerX = margin;
  const innerY = margin;
  const innerW = width - margin * 2;
  const innerH = height - margin * 2;

  // Renderizar a imagem base dentro da área útil do tecido
  const innerBaseCanvas = renderNormalizedOriginal(
    img,
    innerW,
    innerH,
    options.fitMode,
    options.schoolPrimaryColor || '#1e293b'
  );
  const innerBaseCtx = innerBaseCanvas.getContext('2d');
  if (!innerBaseCtx) {
    return { originalDataUrl, embroideredDataUrl: originalDataUrl };
  }
  const srcImageData = innerBaseCtx.getImageData(0, 0, innerW, innerH);

  // Aplicar a técnica artesanal selecionada
  switch (options.style) {
    case 'ponto_cruz':
      applyCrossStitchCraft(ctx, srcImageData, innerX, innerY, innerW, innerH, options.intensity);
      break;
    case 'aplique_feltro':
      applyFeltPatchworkCraft(
        ctx,
        srcImageData,
        innerX,
        innerY,
        innerW,
        innerH,
        options.intensity,
        options.goldOutline
      );
      break;
    case 'bordado_paete':
      applySequinLuxuryCraft(ctx, srcImageData, innerX, innerY, innerW, innerH, options.intensity);
      break;
    case 'bordado_cetim':
    default:
      applySatinEmbroidery(
        ctx,
        srcImageData,
        innerX,
        innerY,
        innerW,
        innerH,
        options.intensity,
        options.goldOutline
      );
      break;
  }

  // Aplicar ondulação realista do tecido na avenida
  if (options.clothWave) {
    applyClothWaveShading(ctx, innerX, innerY, innerW, innerH);
  }

  // Aplicar galão bordado, bainha e franjas douradas
  drawCraftBorderAndFringes(
    ctx,
    width,
    height,
    innerX,
    innerY,
    innerW,
    innerH,
    options.style,
    options.goldFringe,
    options.schoolAccentColor || options.schoolSecondaryColor
  );

  const embroideredDataUrl = craftCanvas.toDataURL('image/png');
  return { originalDataUrl, embroideredDataUrl };
}
