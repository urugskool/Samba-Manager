import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Alegoria3DBlueprint, AlegoriaArchetype } from '../types/alegoria3d';

let cachedIsSoftwareGl: boolean | null = null;

export function detectSoftwareWebGL(): boolean {
  if (cachedIsSoftwareGl !== null) return cachedIsSoftwareGl;
  if (typeof document === 'undefined') {
    cachedIsSoftwareGl = true;
    return true;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedIsSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedIsSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedIsSoftwareGl;
  } catch {
    cachedIsSoftwareGl = true;
    return true;
  }
}

export function seededRand(seed: number): () => number {
  let s = (Math.abs(Math.floor(seed)) % 2147483647) || 1337;
  return () => {
    s = (s * 48271) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function safeColor(hex: string | undefined, fallback: string): THREE.Color {
  try {
    if (hex && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex.trim())) {
      return new THREE.Color(hex.trim());
    }
  } catch {
    // ignore invalid hex
  }
  return new THREE.Color(fallback);
}

function createBannerTexture(
  schoolName: string,
  floatLabel: string,
  primaryHex: string,
  secondaryHex: string,
  accentHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, primaryHex || '#1e1b4b');
  grad.addColorStop(0.5, secondaryHex || '#0f172a');
  grad.addColorStop(1, primaryHex || '#1e1b4b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Ornamental gold carnival filigree borders
  ctx.strokeStyle = accentHex || '#fbbf24';
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

  // Subtle decorative diamond pattern
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  for (let x = 44; x < canvas.width - 44; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 42);
    ctx.lineTo(x + 10, 52);
    ctx.lineTo(x, 62);
    ctx.lineTo(x - 10, 52);
    ctx.closePath();
    ctx.fill();
  }

  // School Name
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.85)';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 54px Inter, system-ui, sans-serif';
  const cleanTitle = (schoolName || 'ESCOLA DE SAMBA').toUpperCase().slice(0, 30);
  ctx.fillText(cleanTitle, canvas.width / 2, 114);

  // Float subtitle
  ctx.fillStyle = accentHex || '#fcd34d';
  ctx.font = '700 30px Inter, system-ui, sans-serif';
  ctx.fillText(floatLabel.toUpperCase().slice(0, 44), canvas.width / 2, 178);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy || 1);
  texture.needsUpdate = true;
  return texture;
}

function createSapucaiRunwayTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#111622';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle wet asphalt speckle
  for (let i = 0; i < 2400; i++) {
    const x = (i * 97) % 512;
    const y = (i * 193) % 512;
    const shade = 18 + (i % 24);
    ctx.fillStyle = `rgba(${shade}, ${shade + 4}, ${shade + 12}, 0.35)`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Iconic Sambódromo white painted lane markings
  ctx.fillStyle = 'rgba(241, 245, 249, 0.72)';
  ctx.fillRect(26, 0, 10, 512);
  ctx.fillRect(476, 0, 10, 512);

  // Center dashed carnival guide line
  ctx.fillStyle = 'rgba(251, 191, 36, 0.25)';
  for (let y = 16; y < 512; y += 64) {
    ctx.fillRect(253, y, 6, 32);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 4);
  texture.anisotropy = Math.min(8, maxAnisotropy || 1);
  texture.needsUpdate = true;
  return texture;
}

function createIntendenteRunwayTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Urban Zona Norte street asphalt (slightly warmer charcoal)
  ctx.fillStyle = '#171922';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 2400; i++) {
    const x = (i * 113) % 512;
    const y = (i * 179) % 512;
    const shade = 22 + (i % 26);
    ctx.fillStyle = `rgba(${shade + 4}, ${shade + 2}, ${shade}, 0.35)`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Painted white-and-amber street curbs / railings strip along Estrada Intendente Magalhães
  ctx.fillStyle = 'rgba(226, 232, 240, 0.8)';
  ctx.fillRect(14, 0, 12, 512);
  ctx.fillRect(486, 0, 12, 512);

  // Authentic urban street dashed double-yellow center stripe
  ctx.fillStyle = 'rgba(245, 158, 11, 0.58)';
  for (let y = 10; y < 512; y += 56) {
    ctx.fillRect(247, y, 5, 32);
    ctx.fillRect(260, y, 5, 32);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 4);
  texture.anisotropy = Math.min(8, maxAnisotropy || 1);
  texture.needsUpdate = true;
  return texture;
}

function createIntendentePortalTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, '#3b0764');
  grad.addColorStop(0.5, '#581c87');
  grad.addColorStop(1, '#3b0764');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 44px system-ui, sans-serif';
  ctx.fillText('PASSARELA INTENDENTE MAGALHÃES', canvas.width / 2, 76);

  ctx.fillStyle = '#fcd34d';
  ctx.font = '700 24px system-ui, sans-serif';
  ctx.fillText('SUPERLIGA CARNAVALESCA · CAMPINHO / MADUREIRA', canvas.width / 2, 134);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy || 1);
  texture.needsUpdate = true;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 22, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0,0,0,0.78)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.42)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export interface BuiltAlegoriaScene {
  scene: THREE.Scene;
  floatGroup: THREE.Group;
  animatedParts: {
    orbitRings: THREE.Object3D[];
    crownCrest: THREE.Object3D | null;
    sparkleCloud: THREE.InstancedMesh | null;
    baseLightBulbs: THREE.InstancedMesh | null;
  };
  setLightingPreset: (mode: 'sapucai' | 'barracao') => void;
  dispose: () => void;
}

/**
 * Builds a complete, grounded 3D Carnival Float (Alegoria) on a Sapucaí runway segment
 * with multi-part procedural sculptures tailored to the enredo & float blueprint.
 */
export function buildAlegoria3DScene(
  blueprint: Alegoria3DBlueprint,
  maxAnisotropy = 4,
  lightingMode: 'sapucai' | 'barracao' = 'sapucai'
): BuiltAlegoriaScene {
  const rand = seededRand(blueprint.seed + blueprint.floatOrder * 97);
  const isTripe = blueprint.elementType === 'tripe';
  const qualityFactor = THREE.MathUtils.clamp(blueprint.finishQuality / 100, 0.45, 1.0);

  const scene = new THREE.Scene();
  const nightBg = new THREE.Color('#070b16');
  const studioBg = new THREE.Color('#131926');
  scene.background = lightingMode === 'sapucai' ? nightBg.clone() : studioBg.clone();
  scene.fog = new THREE.FogExp2(lightingMode === 'sapucai' ? 0x070b16 : 0x131926, 0.022);

  // Color palette from school + accent gold
  const primaryColor = safeColor(blueprint.paletteHex[0], '#b91c1c');
  const secondaryColor = safeColor(blueprint.paletteHex[1], '#f8fafc');
  const goldAccent = safeColor(blueprint.paletteHex[2], '#f59e0b');
  const emissiveGlow = primaryColor.clone().lerp(goldAccent, 0.55);

  // Materials with deliberate roughness/metalness contrast (>= 0.25 variance)
  const goldMat = new THREE.MeshPhysicalMaterial({
    color: goldAccent,
    metalness: 0.92,
    roughness: 0.18 + (1 - qualityFactor) * 0.16,
    clearcoat: 0.65,
    clearcoatRoughness: 0.15
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.88,
    roughness: 0.2
  });

  const primaryVelvetMat = new THREE.MeshStandardMaterial({
    color: primaryColor,
    metalness: 0.12,
    roughness: 0.68
  });

  const primaryLacquerMat = new THREE.MeshPhysicalMaterial({
    color: primaryColor,
    metalness: 0.35,
    roughness: 0.24,
    clearcoat: 0.8,
    clearcoatRoughness: 0.12
  });

  const secondaryMat = new THREE.MeshStandardMaterial({
    color: secondaryColor,
    metalness: 0.15,
    roughness: 0.52
  });

  const darkChassisMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.3,
    roughness: 0.78
  });

  const emissiveMat = new THREE.MeshStandardMaterial({
    color: 0xfffbeb,
    emissive: emissiveGlow,
    emissiveIntensity: 1.4 + qualityFactor * 1.1,
    roughness: 0.2,
    metalness: 0.1
  });

  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: secondaryColor.clone().lerp(new THREE.Color('#38bdf8'), 0.45),
    metalness: 0.1,
    roughness: 0.1,
    transparent: true,
    opacity: 0.78,
    clearcoat: 1.0
  });

  const venueId = blueprint.venueId || 'sapucai';

  // Ground: Marquês de Sapucaí (Especial/Ouro) OR Estrada Intendente Magalhães (Prata/Bronze/Avaliação)
  const runwayTexture =
    venueId === 'intendente'
      ? createIntendenteRunwayTexture(maxAnisotropy)
      : createSapucaiRunwayTexture(maxAnisotropy);
  const runwayMat = new THREE.MeshStandardMaterial({
    map: runwayTexture,
    roughness: venueId === 'intendente' ? 0.58 : 0.46,
    metalness: venueId === 'intendente' ? 0.1 : 0.16
  });
  const runway = new THREE.Mesh(new THREE.PlaneGeometry(42, 68), runwayMat);
  runway.rotation.x = -Math.PI / 2;
  runway.position.y = 0;
  runway.receiveShadow = true;
  scene.add(runway);

  if (venueId === 'sapucai') {
    // SAMBÓDROMO DA MARQUÊS DE SAPUCAÍ: Arquibancadas de concreto (Niemeyer), camarotes e Arco da Apoteose
    const concreteStandMat = new THREE.MeshStandardMaterial({
      color: 0x1e2536,
      roughness: 0.85,
      metalness: 0.08
    });
    const whiteNiemeyerMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.45,
      metalness: 0.12
    });
    const camaroteGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.85,
      roughness: 0.3
    });

    for (const side of [-1, 1]) {
      // Multi-tier monumental Sapucaí concrete grandstands
      for (let tier = 0; tier < 4; tier++) {
        const stand = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.45, 50), concreteStandMat);
        stand.position.set(side * (13.4 + tier * 2.35), 0.72 + tier * 1.4, -2);
        scene.add(stand);
      }
      // Illuminated frisas / camarotes strip along lower concrete wall
      const camaroteStrip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 46), camaroteGlowMat);
      camaroteStrip.position.set(side * 11.75, 1.2, -2);
      scene.add(camaroteStrip);

      // Tall Sapucaí broadcast light towers along avenue
      for (let z = -16; z <= 12; z += 14) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 13.5, 10), darkChassisMat);
        pole.position.set(side * 12.1, 6.75, z);
        scene.add(pole);

        const lampHead = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.35, 0.6), emissiveMat);
        lampHead.position.set(side * 11.2, 13.2, z);
        scene.add(lampHead);
      }
    }

    // Iconic Oscar Niemeyer Praça da Apoteose Monumental Arch in the background
    const apoteoseGroup = new THREE.Group();
    apoteoseGroup.position.set(0, 0, -25.5);
    const apoteoseArch = new THREE.Mesh(
      new THREE.TorusGeometry(11.5, 0.72, 14, 48, Math.PI),
      whiteNiemeyerMat
    );
    apoteoseArch.position.y = 2.0;
    apoteoseGroup.add(apoteoseArch);

    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(1.5, 5.2, 1.6), whiteNiemeyerMat);
      leg.position.set(side * 11.5, 2.6, 0);
      apoteoseGroup.add(leg);
    }
    const apoteoseBar = new THREE.Mesh(new THREE.BoxGeometry(21.5, 0.65, 1.1), whiteNiemeyerMat);
    apoteoseBar.position.y = 7.4;
    apoteoseGroup.add(apoteoseBar);
    scene.add(apoteoseGroup);
  } else {
    // ESTRADA INTENDENTE MAGALHÃES: Passarela popular de rua, arquibancadas tubulares, pórtico Superliga e cordões de luzes
    const tubularStandMat = new THREE.MeshStandardMaterial({
      color: 0x1e1b2e,
      roughness: 0.75,
      metalness: 0.35
    });
    const railingMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.35,
      metalness: 0.75
    });
    const warmSodiumMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.5,
      roughness: 0.2
    });
    const purpleTrussMat = new THREE.MeshStandardMaterial({
      color: 0x4c1d95,
      roughness: 0.5,
      metalness: 0.45
    });

    for (const side of [-1, 1]) {
      // Closer popular tubular grandstands (2 compact tiers)
      for (let tier = 0; tier < 2; tier++) {
        const stand = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.05, 42), tubularStandMat);
        stand.position.set(side * (10.8 + tier * 2.1), 0.55 + tier * 1.05, -2);
        scene.add(stand);
      }
      // Street-level safety railing right where community watches closely
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.95, 44), railingMat);
      rail.position.set(side * 9.3, 0.5, -2);
      scene.add(rail);

      // Urban Rio Zona Norte streetlamps (curved warm sodium lamps)
      for (let z = -12; z <= 12; z += 12) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 9.2, 10), railingMat);
        pole.position.set(side * 9.6, 4.6, z);
        scene.add(pole);

        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.14, 0.14), railingMat);
        arm.position.set(side * 8.8, 9.1, z);
        scene.add(arm);

        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.2, 0.36), warmSodiumMat);
        lamp.position.set(side * 8.1, 8.98, z);
        scene.add(lamp);
      }
    }

    // Iconic Overhead Portal / Pórtico da Intendente Magalhães (Superliga)
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 0, -18.5);
    for (const side of [-1, 1]) {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.95, 10.6, 0.95), purpleTrussMat);
      tower.position.set(side * 9.2, 5.3, 0);
      portalGroup.add(tower);
    }
    const portalTex = createIntendentePortalTexture(maxAnisotropy);
    const portalSignMat = new THREE.MeshStandardMaterial({
      map: portalTex,
      roughness: 0.35,
      metalness: 0.15,
      emissive: 0x3b0764,
      emissiveIntensity: 0.45
    });
    const portalBeam = new THREE.Mesh(new THREE.BoxGeometry(19.4, 2.3, 0.65), portalSignMat);
    portalBeam.position.set(0, 9.6, 0);
    portalGroup.add(portalBeam);
    scene.add(portalGroup);

    // Overhead festive street-carnival light cables spanning the avenue
    for (const zLine of [-10, 2]) {
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 18.6, 6), railingMat);
      cable.rotation.z = Math.PI / 2;
      cable.position.set(0, 8.85, zLine);
      scene.add(cable);

      for (let bx = -7.5; bx <= 7.5; bx += 2.5) {
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), warmSodiumMat);
        bulb.position.set(bx, 8.65, zLine);
        scene.add(bulb);
      }
    }
  }

  // Float root group pivoted at bottom-center (y = 0)
  const floatGroup = new THREE.Group();
  const scaleFactor = isTripe ? 0.68 : 1.0;
  floatGroup.scale.setScalar(scaleFactor);
  scene.add(floatGroup);

  // Grounded contact shadow directly underneath chassis (y = 0.02 to avoid Z-fighting)
  const contactShadowTex = createContactShadowTexture();
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(9.6, 13.8),
    new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55
    })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.02;
  floatGroup.add(contactShadow);

  // 1. MULTI-TIERED CARNIVAL CHASSIS (Primary Silhouette)
  const chassisLength = isTripe ? 6.6 : 9.4;
  const chassisWidth = isTripe ? 4.4 : 5.2;

  // Heavy undercarriage skirt sitting flush above tires
  const lowerSkirt = new THREE.Mesh(
    new THREE.BoxGeometry(chassisWidth, 0.62, chassisLength),
    darkChassisMat
  );
  lowerSkirt.position.y = 0.52;
  lowerSkirt.castShadow = true;
  lowerSkirt.receiveShadow = true;
  floatGroup.add(lowerSkirt);

  // Concealed float wheels (8 wheels along undercarriage)
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.28, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelZPositions = isTripe ? [-2.1, 2.1] : [-3.4, -1.1, 1.1, 3.4];
  for (const wz of wheelZPositions) {
    for (const side of [-1, 1]) {
      const wheel = new THREE.Mesh(wheelGeo, darkChassisMat);
      wheel.position.set(side * (chassisWidth / 2 - 0.16), 0.36, wz);
      floatGroup.add(wheel);
    }
  }

  // Main gilded deck platform with beveled sides
  const deckShape = new THREE.Shape();
  const hw = chassisWidth / 2 + 0.22;
  const hl = chassisLength / 2 + 0.18;
  deckShape.moveTo(-hw + 0.5, -hl);
  deckShape.lineTo(hw - 0.5, -hl);
  deckShape.lineTo(hw, -hl + 0.5);
  deckShape.lineTo(hw, hl - 0.5);
  deckShape.lineTo(hw - 0.5, hl);
  deckShape.lineTo(-hw + 0.5, hl);
  deckShape.lineTo(-hw, hl - 0.5);
  deckShape.lineTo(-hw, -hl + 0.5);
  deckShape.closePath();

  const mainDeckGeo = new THREE.ExtrudeGeometry(deckShape, {
    depth: 0.65,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.12,
    bevelSegments: 3
  });
  mainDeckGeo.rotateX(Math.PI / 2);
  const mainDeck = new THREE.Mesh(mainDeckGeo, primaryLacquerMat);
  mainDeck.position.y = 1.48;
  mainDeck.castShadow = true;
  mainDeck.receiveShadow = true;
  floatGroup.add(mainDeck);

  // Gold metallic perimeter trim rail
  const trimDeck = new THREE.Mesh(
    new THREE.BoxGeometry(chassisWidth + 0.56, 0.16, chassisLength + 0.42),
    goldMat
  );
  trimDeck.position.y = 1.54;
  trimDeck.castShadow = true;
  floatGroup.add(trimDeck);

  // Second stepped carnival deck (rear & center elevated stage)
  const upperDeck = new THREE.Mesh(
    new THREE.BoxGeometry(chassisWidth * 0.82, 0.72, chassisLength * 0.68),
    primaryVelvetMat
  );
  upperDeck.position.set(0, 1.98, -0.45);
  upperDeck.castShadow = true;
  upperDeck.receiveShadow = true;
  floatGroup.add(upperDeck);

  const upperTrim = new THREE.Mesh(
    new THREE.BoxGeometry(chassisWidth * 0.85, 0.12, chassisLength * 0.7),
    goldMat
  );
  upperTrim.position.set(0, 2.36, -0.45);
  floatGroup.add(upperTrim);

  // Front grand carnival staircase leading up to main sculpture
  for (let s = 0; s < 4; s++) {
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(2.1 - s * 0.12, 0.18, 0.42),
      s % 2 === 0 ? secondaryMat : goldMat
    );
    step.position.set(0, 1.62 + s * 0.19, chassisLength * 0.34 - s * 0.35);
    step.castShadow = true;
    floatGroup.add(step);
  }

  // Procedural Canvas Banners on left & right chassis sides (School Name + Float Title)
  const floatTag =
    blueprint.elementType === 'abre_alas'
      ? `ABRE-ALAS · ${blueprint.name}`
      : blueprint.elementType === 'tripe'
      ? `TRIPÉ · ${blueprint.name}`
      : `ALEGORIA ${blueprint.floatOrder} · ${blueprint.name}`;

  const bannerTexture = createBannerTexture(
    blueprint.schoolShortName || blueprint.schoolName,
    floatTag,
    blueprint.paletteHex[0],
    blueprint.paletteHex[1],
    blueprint.paletteHex[2],
    maxAnisotropy
  );
  const bannerMat = new THREE.MeshStandardMaterial({
    map: bannerTexture,
    roughness: 0.42,
    metalness: 0.18,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });

  const bannerGeo = new THREE.PlaneGeometry(chassisLength * 0.76, 0.74);
  for (const side of [-1, 1]) {
    const banner = new THREE.Mesh(bannerGeo, bannerMat);
    banner.position.set(side * (chassisWidth / 2 + 0.32), 1.12, 0);
    banner.rotation.y = side * (Math.PI / 2);
    floatGroup.add(banner);
  }

  // Corner illuminated carnival columns + destaque pedestals (4 corners)
  const columnPositions: [number, number][] = [
    [-chassisWidth * 0.4, chassisLength * 0.36],
    [chassisWidth * 0.4, chassisLength * 0.36],
    [-chassisWidth * 0.4, -chassisLength * 0.36],
    [chassisWidth * 0.4, -chassisLength * 0.36]
  ];
  const pedestalPoints = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(0.42, 0),
    new THREE.Vector2(0.35, 0.25),
    new THREE.Vector2(0.24, 0.65),
    new THREE.Vector2(0.32, 1.15),
    new THREE.Vector2(0.46, 1.35),
    new THREE.Vector2(0.01, 1.38)
  ];
  const pedestalGeo = new THREE.LatheGeometry(pedestalPoints, 18);

  columnPositions.forEach(([cx, cz], idx) => {
    const pedestal = new THREE.Mesh(pedestalGeo, idx % 2 === 0 ? goldMat : secondaryMat);
    pedestal.position.set(cx, 1.56, cz);
    pedestal.castShadow = true;
    floatGroup.add(pedestal);

    // Stylized carnival destaque crown / feather plume finial atop each corner pedestal
    const finialGroup = new THREE.Group();
    finialGroup.position.set(cx, 2.98, cz);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), crystalMat);
    finialGroup.add(gem);
    for (let f = 0; f < 5; f++) {
      const feather = new THREE.Mesh(
        new THREE.ConeGeometry(0.08, 0.85, 6),
        f % 2 === 0 ? primaryLacquerMat : goldMat
      );
      const angle = (f / 5) * Math.PI - Math.PI / 2;
      feather.position.set(Math.sin(angle) * 0.16, 0.28, -0.05);
      feather.rotation.z = -angle * 0.65;
      finialGroup.add(feather);
    }
    floatGroup.add(finialGroup);
  });

  // Instanced LED Perimeter Lights around the float deck
  const bulbCoords: THREE.Vector3[] = [];
  const halfW = chassisWidth / 2 + 0.3;
  const halfL = chassisLength / 2 + 0.24;
  for (let z = -halfL; z <= halfL; z += 0.68) {
    bulbCoords.push(new THREE.Vector3(-halfW, 1.58, z));
    bulbCoords.push(new THREE.Vector3(halfW, 1.58, z));
  }
  for (let x = -halfW + 0.5; x <= halfW - 0.5; x += 0.68) {
    bulbCoords.push(new THREE.Vector3(x, 1.58, halfL));
    bulbCoords.push(new THREE.Vector3(x, 1.58, -halfL));
  }
  const bulbGeo = new THREE.SphereGeometry(0.075, 8, 8);
  const baseLightBulbs = new THREE.InstancedMesh(bulbGeo, emissiveMat, bulbCoords.length);
  const dummy = new THREE.Object3D();
  bulbCoords.forEach((pos, idx) => {
    dummy.position.copy(pos);
    dummy.scale.setScalar(0.9 + (idx % 3) * 0.12);
    dummy.updateMatrix();
    baseLightBulbs.setMatrixAt(idx, dummy.matrix);
  });
  baseLightBulbs.instanceMatrix.needsUpdate = true;
  baseLightBulbs.computeBoundingSphere();
  floatGroup.add(baseLightBulbs);

  // 2. MONUMENTAL ARCHETYPE-DRIVEN CENTERPIECE SCULPTURE (Secondary & Hero Silhouette)
  const orbitRings: THREE.Object3D[] = [];
  let crownCrest: THREE.Object3D | null = null;
  const heroRoot = new THREE.Group();
  heroRoot.position.set(0, 2.4, -0.45);
  floatGroup.add(heroRoot);

  buildArchetypeSculpture(
    blueprint.archetype,
    heroRoot,
    {
      goldMat,
      chromeMat,
      primaryVelvetMat,
      primaryLacquerMat,
      secondaryMat,
      emissiveMat,
      crystalMat
    },
    orbitRings,
    (crest) => {
      crownCrest = crest;
    },
    rand
  );

  // 3. FLOATING CARNIVAL SPARKLES / CONFETTI HALO (InstancedMesh)
  const sparkleCount = 44;
  const sparkleGeo = new THREE.OctahedronGeometry(0.07, 0);
  const sparkleMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: goldAccent,
    emissiveIntensity: 1.3,
    roughness: 0.2,
    metalness: 0.8
  });
  const sparkleCloud = new THREE.InstancedMesh(sparkleGeo, sparkleMat, sparkleCount);
  const colorPalette = [primaryColor, secondaryColor, goldAccent];
  for (let i = 0; i < sparkleCount; i++) {
    const angle = rand() * Math.PI * 2;
    const radius = 2.6 + rand() * 3.4;
    const height = 2.2 + rand() * 5.2;
    dummy.position.set(Math.cos(angle) * radius, height, Math.sin(angle) * radius * 1.15);
    dummy.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
    dummy.scale.setScalar(0.75 + rand() * 0.65);
    dummy.updateMatrix();
    sparkleCloud.setMatrixAt(i, dummy.matrix);
    sparkleCloud.setColorAt(i, colorPalette[i % colorPalette.length]);
  }
  sparkleCloud.instanceMatrix.needsUpdate = true;
  if (sparkleCloud.instanceColor) sparkleCloud.instanceColor.needsUpdate = true;
  sparkleCloud.frustumCulled = false;
  floatGroup.add(sparkleCloud);

  // 4. BALANCED 3-POINT + SAPUCAÍ SPOTLIGHT RIG (Warm/Cool Contrast)
  const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, lightingMode === 'sapucai' ? 0.85 : 1.15);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff1d6, lightingMode === 'sapucai' ? 2.15 : 2.4);
  keyLight.position.set(9, 14, 10);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.camera.left = -10;
  keyLight.shadow.camera.right = 10;
  keyLight.shadow.camera.top = 12;
  keyLight.shadow.camera.bottom = -8;
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 36;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(primaryColor.clone().lerp(new THREE.Color('#60a5fa'), 0.45), 1.45);
  rimLight.position.set(-10, 9, -9);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(goldAccent, 38, 26, 1.6);
  fillLight.position.set(0, 6.2, 5.2);
  scene.add(fillLight);

  const setLightingPreset = (mode: 'sapucai' | 'barracao') => {
    if (mode === 'sapucai') {
      scene.background = nightBg.clone();
      scene.fog = new THREE.FogExp2(0x070b16, 0.022);
      hemiLight.intensity = 0.85;
      keyLight.intensity = 2.15;
      rimLight.intensity = 1.45;
      fillLight.intensity = 38;
    } else {
      scene.background = studioBg.clone();
      scene.fog = new THREE.FogExp2(0x131926, 0.015);
      hemiLight.intensity = 1.25;
      keyLight.intensity = 2.55;
      rimLight.intensity = 1.05;
      fillLight.intensity = 24;
    }
  };

  const dispose = () => {
    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => {
          if (!m) return;
          const std = m as THREE.MeshStandardMaterial;
          std.map?.dispose();
          std.dispose();
        });
      }
    });
    bannerTexture.dispose();
    runwayTexture.dispose();
    contactShadowTex.dispose();
  };

  return {
    scene,
    floatGroup,
    animatedParts: {
      orbitRings,
      crownCrest,
      sparkleCloud,
      baseLightBulbs
    },
    setLightingPreset,
    dispose
  };
}

function buildArchetypeSculpture(
  archetype: AlegoriaArchetype,
  root: THREE.Group,
  mats: {
    goldMat: THREE.Material;
    chromeMat: THREE.Material;
    primaryVelvetMat: THREE.Material;
    primaryLacquerMat: THREE.Material;
    secondaryMat: THREE.Material;
    emissiveMat: THREE.Material;
    crystalMat: THREE.Material;
  },
  orbitRings: THREE.Object3D[],
  setCrownCrest: (obj: THREE.Object3D) => void,
  rand: () => number
) {
  const { goldMat, chromeMat, primaryVelvetMat, primaryLacquerMat, secondaryMat, emissiveMat, crystalMat } = mats;

  // Grand illuminated rear carnival arch (TubeGeometry) common to monumental Rio floats
  const buildIlluminatedArch = (radiusX: number, heightY: number, zOffset: number, tubeRadius = 0.16) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 16; i++) {
      const t = (i / 16) * Math.PI;
      pts.push(new THREE.Vector3(Math.cos(t) * radiusX, Math.sin(t) * heightY, zOffset));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const archMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, tubeRadius, 12, false), goldMat);
    archMesh.castShadow = true;
    root.add(archMesh);

    const innerGlow = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 28, tubeRadius * 0.42, 8, false),
      emissiveMat
    );
    innerGlow.position.z = 0.14;
    root.add(innerGlow);
  };

  if (archetype === 'trono_coroa') {
    buildIlluminatedArch(2.35, 4.35, -1.55, 0.18);
    buildIlluminatedArch(1.75, 3.45, -1.15, 0.12);

    // Sculpted imperial throne dais
    const dais = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.85, 0.7, 10), primaryVelvetMat);
    dais.position.y = 0.35;
    dais.castShadow = true;
    root.add(dais);

    const throneBack = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.65, 0.36), primaryLacquerMat);
    throneBack.position.set(0, 1.85, -0.75);
    throneBack.castShadow = true;
    root.add(throneBack);

    // Fluted golden side pillars
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.1, 14), goldMat);
      pillar.position.set(side * 1.15, 1.65, -0.65);
      pillar.castShadow = true;
      root.add(pillar);
    }

    // Monumental sculpted floating carnival crown + radial sunburst
    const crownGroup = new THREE.Group();
    crownGroup.position.set(0, 3.65, -0.15);
    const crownBand = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.18, 12, 28), goldMat);
    crownBand.rotation.x = Math.PI / 2;
    crownGroup.add(crownBand);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.82, 6), goldMat);
      spike.position.set(Math.cos(a) * 0.84, 0.42, Math.sin(a) * 0.84);
      crownGroup.add(spike);
      const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), crystalMat);
      jewel.position.set(Math.cos(a) * 0.88, 0.88, Math.sin(a) * 0.88);
      crownGroup.add(jewel);
    }
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 20), crystalMat);
    orb.position.y = 0.22;
    crownGroup.add(orb);
    root.add(crownGroup);
    setCrownCrest(crownGroup);

    // Radial sunburst rays behind throne
    for (let i = 0; i < 11; i++) {
      const angle = ((i / 10) - 0.5) * Math.PI * 0.92;
      const ray = new THREE.Mesh(new THREE.ConeGeometry(0.12, 2.35, 5), i % 2 === 0 ? goldMat : emissiveMat);
      ray.position.set(Math.sin(angle) * 1.55, 2.5 + Math.cos(angle) * 1.55, -1.65);
      ray.rotation.z = -angle;
      root.add(ray);
    }
    return;
  }

  if (archetype === 'terreiro_orixa') {
    buildIlluminatedArch(2.3, 4.15, -1.5, 0.16);

    // Ceremonial stepped circular altar
    for (let tier = 0; tier < 3; tier++) {
      const ring = new THREE.Mesh(
        new THREE.CylinderGeometry(1.7 - tier * 0.34, 1.9 - tier * 0.34, 0.38, 24),
        tier % 2 === 0 ? primaryVelvetMat : goldMat
      );
      ring.position.y = 0.2 + tier * 0.38;
      ring.castShadow = true;
      root.add(ring);
    }

    // Sacred Atabaque drums via LatheGeometry flanking the altar
    const drumProfile = [
      new THREE.Vector2(0.02, 0),
      new THREE.Vector2(0.22, 0),
      new THREE.Vector2(0.32, 0.65),
      new THREE.Vector2(0.36, 1.15),
      new THREE.Vector2(0.33, 1.48),
      new THREE.Vector2(0.02, 1.5)
    ];
    const drumGeo = new THREE.LatheGeometry(drumProfile, 20);
    for (const side of [-1, 1]) {
      const drum = new THREE.Mesh(drumGeo, primaryLacquerMat);
      drum.position.set(side * 1.48, 0.08, 0.65);
      drum.rotation.z = side * -0.14;
      drum.castShadow = true;
      root.add(drum);

      const drumRim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.05, 8, 20), goldMat);
      drumRim.rotation.x = Math.PI / 2;
      drumRim.position.set(side * 1.66, 1.48, 0.65);
      root.add(drumRim);
    }

    // Central golden ancestral solar medallion & ceremonial crescent/axe crest
    const medallionGroup = new THREE.Group();
    medallionGroup.position.set(0, 2.85, -0.2);

    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.18, 28), goldMat);
    disc.rotation.x = Math.PI / 2;
    medallionGroup.add(disc);

    const innerSun = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.09, 10, 28), emissiveMat);
    medallionGroup.add(innerSun);

    // Double-blade sculpted ancestral symbol (Oxê / ceremonial wings)
    for (const side of [-1, 1]) {
      const bladeShape = new THREE.Shape();
      bladeShape.moveTo(0, -0.35);
      bladeShape.quadraticCurveTo(side * 1.1, -0.85, side * 1.45, 0);
      bladeShape.quadraticCurveTo(side * 1.1, 0.85, 0, 0.35);
      bladeShape.closePath();
      const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.04,
        bevelSegments: 2
      });
      bladeGeo.translate(0, 0, -0.08);
      const blade = new THREE.Mesh(bladeGeo, goldMat);
      medallionGroup.add(blade);
    }

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 2.45, 14), secondaryMat);
    shaft.position.y = -0.85;
    medallionGroup.add(shaft);

    root.add(medallionGroup);
    setCrownCrest(medallionGroup);

    // Glowing ceremonial braziers at front flanks
    for (const side of [-1, 1]) {
      const bowl = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.55, 12), goldMat);
      bowl.rotation.x = Math.PI;
      bowl.position.set(side * 1.1, 0.95, 1.55);
      root.add(bowl);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.72, 10), emissiveMat);
      flame.position.set(side * 1.1, 1.55, 1.55);
      root.add(flame);
    }
    return;
  }

  if (archetype === 'floresta_amazonia') {
    // Organic stepped emerald & gold mossy terrace
    const mound = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.15, 0.75, 14), primaryVelvetMat);
    mound.position.y = 0.38;
    mound.castShadow = true;
    root.add(mound);

    // Monumental sculpted sacred tree / samaúma trunk with gilded roots
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.4, -0.4),
      new THREE.Vector3(0.22, 1.6, -0.55),
      new THREE.Vector3(-0.14, 2.8, -0.35),
      new THREE.Vector3(0, 3.8, -0.2)
    ]);
    const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 24, 0.42, 12, false), goldMat);
    trunk.castShadow = true;
    root.add(trunk);

    // Layered carnival canopy crowns
    const canopyPositions: [number, number, number, number][] = [
      [0, 4.1, -0.2, 1.45],
      [-1.15, 3.45, -0.55, 1.05],
      [1.15, 3.55, -0.45, 1.1],
      [0, 3.35, -1.25, 1.15],
      [0, 4.75, -0.2, 0.85]
    ];
    canopyPositions.forEach(([x, y, z, r], idx) => {
      const crown = new THREE.Mesh(
        new THREE.DodecahedronGeometry(r, 1),
        idx % 2 === 0 ? primaryLacquerMat : secondaryMat
      );
      crown.scale.set(1.25, 0.68, 1.1);
      crown.position.set(x, y, z);
      crown.castShadow = true;
      root.add(crown);
    });

    // Sculpted cascading crystal waterfall ribbons at front
    for (let i = -1; i <= 1; i++) {
      const waterCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(i * 0.45, 2.25, 0.15),
        new THREE.Vector3(i * 0.55, 1.35, 0.95),
        new THREE.Vector3(i * 0.65, 0.25, 1.85)
      ]);
      const stream = new THREE.Mesh(new THREE.TubeGeometry(waterCurve, 20, 0.16, 10, false), crystalMat);
      root.add(stream);
    }

    // Soaring sculpted mythical macaw / golden eagle wings above canopy
    const birdGroup = new THREE.Group();
    birdGroup.position.set(0, 4.95, 0.15);
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.quadraticCurveTo(0.85, 0.95, 1.85, 0.65);
    wingShape.quadraticCurveTo(1.2, -0.1, 0, -0.25);
    wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2
    });
    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(wingGeo, side === 1 ? goldMat : emissiveMat);
      wing.scale.x = side;
      birdGroup.add(wing);
    }
    const birdBody = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 1), goldMat);
    birdGroup.add(birdBody);
    root.add(birdGroup);
    setCrownCrest(birdGroup);
    return;
  }

  if (archetype === 'caravela_oceano') {
    // Sweeping sculpted ship hull sitting atop rolling ocean wave crests
    const hullShape = new THREE.Shape();
    hullShape.moveTo(-1.35, 0);
    hullShape.lineTo(1.35, 0);
    hullShape.quadraticCurveTo(1.85, 0.9, 1.55, 1.65);
    hullShape.lineTo(-1.55, 1.65);
    hullShape.quadraticCurveTo(-1.85, 0.9, -1.35, 0);
    const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
      depth: 4.8,
      bevelEnabled: true,
      bevelThickness: 0.18,
      bevelSize: 0.14,
      bevelSegments: 3
    });
    hullGeo.translate(0, 0, -2.4);
    const hull = new THREE.Mesh(hullGeo, primaryLacquerMat);
    hull.castShadow = true;
    root.add(hull);

    // Ornate stern castle & golden bowsprit
    const stern = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 1.5), goldMat);
    stern.position.set(0, 2.05, -1.65);
    stern.castShadow = true;
    root.add(stern);

    const bowsprit = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 2.6, 10), goldMat);
    bowsprit.rotation.x = Math.PI / 3;
    bowsprit.position.set(0, 1.85, 2.55);
    root.add(bowsprit);

    // Sculpted towering main mast & billowing carnival sails
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 4.6, 12), chromeMat);
    mast.position.set(0, 3.2, 0.1);
    mast.castShadow = true;
    root.add(mast);

    const sailConfigs = [
      { y: 3.1, w: 2.9, h: 1.55, z: 0.25 },
      { y: 4.45, w: 2.0, h: 1.05, z: 0.2 }
    ];
    sailConfigs.forEach((sc, idx) => {
      const sail = new THREE.Mesh(
        new THREE.CylinderGeometry(sc.w * 0.55, sc.w * 0.55, sc.h, 18, 1, true, -Math.PI * 0.34, Math.PI * 0.68),
        idx === 0 ? secondaryMat : goldMat
      );
      sail.position.set(0, sc.y, sc.z - 0.55);
      sail.castShadow = true;
      root.add(sail);
    });

    // Sculpted rolling crystal wave crests along the float flanks
    for (const side of [-1, 1]) {
      for (let w = 0; w < 4; w++) {
        const wave = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.18, 10, 18, Math.PI * 1.15), crystalMat);
        wave.position.set(side * 1.82, 0.38, -1.8 + w * 1.25);
        wave.rotation.y = side * (Math.PI / 2);
        root.add(wave);
      }
    }

    // Compass rose / golden star pennant atop mast
    const pennant = new THREE.Group();
    pennant.position.set(0, 5.45, 0.1);
    const starRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.07, 8, 20), goldMat);
    pennant.add(starRing);
    const starCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.3, 0), emissiveMat);
    pennant.add(starCore);
    root.add(pennant);
    setCrownCrest(pennant);
    return;
  }

  if (archetype === 'templo_barroco') {
    buildIlluminatedArch(2.25, 4.2, -1.55, 0.16);

    // Monumental Baroque colonnade (6 fluted columns)
    const colX = [-1.65, -0.85, 0.85, 1.65];
    colX.forEach((cx) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 2.75, 14), secondaryMat);
      col.position.set(cx, 1.4, -0.35);
      col.castShadow = true;
      root.add(col);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.22, 0.52), goldMat);
      cap.position.set(cx, 2.82, -0.35);
      root.add(cap);
    });

    // Ornate pediment & frieze
    const frieze = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.42, 1.65), primaryLacquerMat);
    frieze.position.set(0, 3.05, -0.45);
    frieze.castShadow = true;
    root.add(frieze);

    // Sculpted baroque cupola dome via LatheGeometry
    const domeProfile = [
      new THREE.Vector2(1.42, 0),
      new THREE.Vector2(1.38, 0.35),
      new THREE.Vector2(1.15, 0.92),
      new THREE.Vector2(0.72, 1.48),
      new THREE.Vector2(0.28, 1.85),
      new THREE.Vector2(0.06, 2.35),
      new THREE.Vector2(0.01, 2.45)
    ];
    const dome = new THREE.Mesh(new THREE.LatheGeometry(domeProfile, 24), goldMat);
    dome.position.set(0, 3.24, -0.45);
    dome.castShadow = true;
    root.add(dome);

    // Luminous baroque rose window centerpiece
    const roseGroup = new THREE.Group();
    roseGroup.position.set(0, 1.65, 0.42);
    const outerRose = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.1, 10, 24), goldMat);
    roseGroup.add(outerRose);
    const roseGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.1, 24), crystalMat);
    roseGlass.rotation.x = Math.PI / 2;
    roseGroup.add(roseGlass);
    const roseCenter = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), emissiveMat);
    roseGroup.add(roseCenter);
    root.add(roseGroup);
    setCrownCrest(roseGroup);
    return;
  }

  // Default / 'cosmo_fantasia' (Futuristic / Fantasy / Carnival Extravaganza)
  buildIlluminatedArch(2.4, 4.4, -1.5, 0.15);

  // Stepped glowing stage core
  const coreBase = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.75, 0.95, 12), primaryLacquerMat);
  coreBase.position.y = 0.48;
  coreBase.castShadow = true;
  root.add(coreBase);

  // Floating celestial crystal sphere surrounded by rotating gilded orbital rings
  const sphereCenter = new THREE.Group();
  sphereCenter.position.set(0, 2.95, -0.1);
  const coreSphere = new THREE.Mesh(new THREE.IcosahedronGeometry(0.92, 1), crystalMat);
  coreSphere.castShadow = true;
  sphereCenter.add(coreSphere);

  const innerCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.54, 0), emissiveMat);
  sphereCenter.add(innerCore);

  for (let r = 0; r < 3; r++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.38 + r * 0.34, 0.085, 12, 36),
      r === 1 ? emissiveMat : goldMat
    );
    ring.rotation.set(0.45 + r * 0.72, r * 0.65, rand() * 0.5);
    sphereCenter.add(ring);
    orbitRings.push(ring);
  }
  root.add(sphereCenter);
  setCrownCrest(sphereCenter);

  // Twin side star-spire obelisks
  for (const side of [-1, 1]) {
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.32, 3.1, 6), chromeMat);
    spire.position.set(side * 1.78, 1.55, 0.45);
    spire.castShadow = true;
    root.add(spire);
    const tip = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), emissiveMat);
    tip.position.set(side * 1.78, 3.2, 0.45);
    root.add(tip);
  }
}

/**
 * Fallback 2D canvas illustration if WebGL is unavailable in the host browser.
 */
function renderFallback2DCanvas(blueprint: Alegoria3DBlueprint, width: number, height: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#070b16');
  grad.addColorStop(0.55, blueprint.paletteHex[0] || '#1e1b4b');
  grad.addColorStop(1, '#090d16');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = blueprint.paletteHex[2] || '#fbbf24';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, width - 48, height - 48);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = '800 28px Inter, system-ui, sans-serif';
  ctx.fillText(blueprint.schoolName.toUpperCase(), width / 2, height * 0.42);
  ctx.fillStyle = blueprint.paletteHex[2] || '#fcd34d';
  ctx.font = '700 20px Inter, system-ui, sans-serif';
  ctx.fillText(blueprint.name, width / 2, height * 0.56);

  return canvas.toDataURL('image/jpeg', 0.82);
}

/**
 * Offscreen Three.js snapshot renderer: renders a crisp 16:9 3D photograph of the carnival float
 * on the Sapucaí runway and immediately disposes GPU resources cleanly.
 */
export function renderAlegoriaSnapshotDataUrl(
  blueprint: Alegoria3DBlueprint,
  options?: { width?: number; height?: number; angleIndex?: number }
): string {
  const width = options?.width ?? 640;
  const height = options?.height ?? 360;
  const angleIndex = options?.angleIndex ?? (blueprint.floatOrder % 3);

  if (typeof document === 'undefined') return '';

  let renderer: THREE.WebGLRenderer | null = null;
  let pmremGenerator: THREE.PMREMGenerator | null = null;
  let envRT: THREE.WebGLRenderTarget | null = null;
  let built: BuiltAlegoriaScene | null = null;

  try {
    const isSoftwareGl = detectSoftwareWebGL();
    const canvas = document.createElement('canvas');
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isSoftwareGl,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    built = buildAlegoria3DScene(blueprint, maxAniso, 'sapucai');

    // Mandatory studio environment reflection (RoomEnvironment) for realistic gilded gold & chrome
    pmremGenerator = new THREE.PMREMGenerator(renderer);
    envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    built.scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 120);
    if (angleIndex === 0) {
      // Dramatic 3/4 Sapucaí hero angle
      camera.position.set(8.6, 5.4, 9.8);
      camera.lookAt(0, 2.7, -0.2);
    } else if (angleIndex === 1) {
      // Low monumental press-photographer angle
      camera.position.set(-7.8, 3.9, 10.2);
      camera.lookAt(0, 3.0, -0.3);
    } else {
      // High Sambódromo TV broadcast crane angle
      camera.position.set(7.4, 7.6, 8.6);
      camera.lookAt(0, 2.4, -0.4);
    }

    renderer.render(built.scene, camera);
    const dataUrl = renderer.domElement.toDataURL('image/jpeg', 0.82);

    return dataUrl;
  } catch (err) {
    console.warn('[Alegoria3DBuilder] WebGL snapshot fallback activated:', err);
    return renderFallback2DCanvas(blueprint, width, height);
  } finally {
    built?.dispose();
    envRT?.dispose();
    pmremGenerator?.dispose();
    if (renderer) {
      renderer.dispose();
      renderer.forceContextLoss();
    }
  }
}
