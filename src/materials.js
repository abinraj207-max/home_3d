import * as THREE from 'three';
import {
  createMarbleTexture,
  createWoodSlatPair,
  createWoodGrainTexture,
  createStackedStonePair,
  createStuccoBumpTexture,
  createPaverTexture,
  createAsphaltTexture,
  createGrassTexture,
  createRugTexture,
  createArtworkTexture
} from './textures.js';

export function createMaterials() {
  const marbleFloorTex = createMarbleTexture({
    base: '#ede5d8',
    vein: '#c2b3a1',
    vein2: '#ded4c4',
    tiles: 3,
    repeat: 4
  });

  const marbleWallTex = createMarbleTexture({
    base: '#ded5c8',
    vein: '#b0a08d',
    vein2: '#c9bcab',
    tiles: 1,
    repeat: 1
  });

  const bathMarbleTex = createMarbleTexture({
    base: '#9b826d',
    vein: '#dfd0bd',
    vein2: '#755f4e',
    tiles: 2,
    repeat: 2
  });

  const woodSlatPair = createWoodSlatPair({ slats: 14, repeatX: 2, repeatY: 1 });
  const woodGrainTex = createWoodGrainTexture({ repeat: 1 });
  const darkWoodTex = createWoodGrainTexture({ base: '#593720', dark: '#301a0c', repeat: 1 });
  const stonePair = createStackedStonePair(1.5, 3);
  const stuccoBump = createStuccoBumpTexture(6);
  const paverTex = createPaverTexture(5, 5);
  const asphaltTex = createAsphaltTexture(8, 2);
  const grassTex = createGrassTexture(10);
  const rugTex = createRugTexture('#cfc5b5');
  const artMountainsTex = createArtworkTexture('mountains');
  const artBotanicalTex = createArtworkTexture('botanical');

  const ledMaterials = [];
  function makeLed(color = 0xffc478, intensity = 1.6) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xfff3e0,
      emissive: new THREE.Color(color),
      emissiveIntensity: intensity,
      roughness: 0.25,
      metalness: 0.0
    });
    mat.userData.baseIntensity = intensity;
    ledMaterials.push(mat);
    return mat;
  }

  const mats = {
    exteriorWall: new THREE.MeshStandardMaterial({
      color: 0xf4efe7,
      bumpMap: stuccoBump,
      bumpScale: 0.008,
      roughness: 0.86,
      metalness: 0.02
    }),
    interiorWall: new THREE.MeshStandardMaterial({
      color: 0xede5d9,
      bumpMap: stuccoBump,
      bumpScale: 0.004,
      roughness: 0.8,
      metalness: 0.02
    }),
    ceiling: new THREE.MeshStandardMaterial({
      color: 0xf6f2eb,
      roughness: 0.88,
      metalness: 0.0
    }),
    marbleFloor: new THREE.MeshPhysicalMaterial({
      map: marbleFloorTex,
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 0.55,
      clearcoatRoughness: 0.14,
      envMapIntensity: 0.85
    }),
    marbleFeature: new THREE.MeshPhysicalMaterial({
      map: marbleWallTex,
      roughness: 0.2,
      metalness: 0.04,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
      envMapIntensity: 0.75
    }),
    bathMarble: new THREE.MeshPhysicalMaterial({
      map: bathMarbleTex,
      roughness: 0.18,
      metalness: 0.05,
      clearcoat: 0.5,
      clearcoatRoughness: 0.15,
      envMapIntensity: 0.8
    }),
    terraceTile: new THREE.MeshStandardMaterial({
      map: createMarbleTexture({
        base: '#cdc5b9',
        vein: '#aba193',
        vein2: '#bfb6a8',
        tiles: 4,
        repeat: 3
      }),
      roughness: 0.62,
      metalness: 0.04
    }),
    stoneCladding: new THREE.MeshStandardMaterial({
      map: stonePair.map,
      bumpMap: stonePair.bumpMap,
      bumpScale: 0.04,
      roughness: 0.88,
      metalness: 0.04
    }),
    woodSlat: new THREE.MeshStandardMaterial({
      map: woodSlatPair.map,
      bumpMap: woodSlatPair.bumpMap,
      bumpScale: 0.035,
      roughness: 0.52,
      metalness: 0.05
    }),
    woodDoor: new THREE.MeshStandardMaterial({
      map: woodGrainTex,
      roughness: 0.42,
      metalness: 0.06,
      envMapIntensity: 0.65
    }),
    darkWood: new THREE.MeshStandardMaterial({
      map: darkWoodTex,
      roughness: 0.44,
      metalness: 0.08,
      envMapIntensity: 0.65
    }),
    blackMetal: new THREE.MeshStandardMaterial({
      color: 0x1c1e22,
      roughness: 0.28,
      metalness: 0.84,
      envMapIntensity: 1.0
    }),
    chromeMetal: new THREE.MeshStandardMaterial({
      color: 0xe2e6eb,
      roughness: 0.14,
      metalness: 0.94,
      envMapIntensity: 1.15
    }),
    stainlessSteel: new THREE.MeshStandardMaterial({
      color: 0xa2a9b0,
      roughness: 0.22,
      metalness: 0.88,
      envMapIntensity: 1.05
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xd4eaf5,
      transparent: true,
      opacity: 0.26,
      roughness: 0.05,
      metalness: 0.08,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      depthWrite: false,
      envMapIntensity: 1.25
    }),
    smokedGlass: new THREE.MeshPhysicalMaterial({
      color: 0x26201b,
      transparent: true,
      opacity: 0.48,
      roughness: 0.08,
      metalness: 0.12,
      clearcoat: 0.9,
      depthWrite: false,
      envMapIntensity: 1.0
    }),
    mirror: new THREE.MeshStandardMaterial({
      color: 0xe4ebf0,
      roughness: 0.04,
      metalness: 0.96,
      envMapIntensity: 1.3
    }),

    // Fabrics & Furniture
    creamFabric: new THREE.MeshStandardMaterial({
      color: 0xe2d9cc,
      roughness: 0.92,
      metalness: 0.0
    }),
    beigeFabric: new THREE.MeshStandardMaterial({
      color: 0xc9bcac,
      roughness: 0.92,
      metalness: 0.0
    }),
    oliveFabric: new THREE.MeshStandardMaterial({
      color: 0x57613c,
      roughness: 0.9,
      metalness: 0.0
    }),
    brownThrow: new THREE.MeshStandardMaterial({
      color: 0x6c5442,
      roughness: 0.92,
      metalness: 0.0
    }),
    taupeCabinet: new THREE.MeshPhysicalMaterial({
      color: 0x9f9284,
      roughness: 0.36,
      metalness: 0.05,
      clearcoat: 0.25,
      clearcoatRoughness: 0.25
    }),
    quartzCounter: new THREE.MeshPhysicalMaterial({
      color: 0xf2ede5,
      roughness: 0.14,
      metalness: 0.03,
      clearcoat: 0.65,
      clearcoatRoughness: 0.1
    }),
    ceramicWhite: new THREE.MeshPhysicalMaterial({
      color: 0xf9f7f2,
      roughness: 0.1,
      metalness: 0.02,
      clearcoat: 0.85,
      clearcoatRoughness: 0.08,
      envMapIntensity: 0.95
    }),
    bathWater: new THREE.MeshPhysicalMaterial({
      color: 0x9bd1dc,
      transparent: true,
      opacity: 0.55,
      roughness: 0.05,
      clearcoat: 1.0,
      envMapIntensity: 1.1
    }),
    rug: new THREE.MeshStandardMaterial({
      map: rugTex,
      roughness: 0.96,
      metalness: 0.0
    }),
    tvScreen: new THREE.MeshPhysicalMaterial({
      color: 0x090b0f,
      roughness: 0.08,
      metalness: 0.25,
      clearcoat: 0.95,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.1
    }),

    // Exterior & Greenery
    drivewayPaver: new THREE.MeshStandardMaterial({
      map: paverTex,
      roughness: 0.68,
      metalness: 0.06
    }),
    asphalt: new THREE.MeshStandardMaterial({
      map: asphaltTex,
      roughness: 0.88,
      metalness: 0.02
    }),
    grass: new THREE.MeshStandardMaterial({
      map: grassTex,
      roughness: 0.95,
      metalness: 0.0
    }),
    soil: new THREE.MeshStandardMaterial({
      color: 0x3b2d22,
      roughness: 0.98
    }),
    leafGreen: new THREE.MeshStandardMaterial({
      color: 0x3d6d33,
      roughness: 0.62,
      metalness: 0.04,
      side: THREE.DoubleSide
    }),
    leafBright: new THREE.MeshStandardMaterial({
      color: 0x578c3f,
      roughness: 0.58,
      metalness: 0.04,
      side: THREE.DoubleSide
    }),
    carPaint: new THREE.MeshPhysicalMaterial({
      color: 0x1d232c,
      roughness: 0.14,
      metalness: 0.72,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.35
    }),

    // Artworks
    artMountains: new THREE.MeshStandardMaterial({
      map: artMountainsTex,
      roughness: 0.65
    }),
    artBotanical: new THREE.MeshStandardMaterial({
      map: artBotanicalTex,
      roughness: 0.65
    }),

    // Emissive LED strips & fixtures (tuned for soft Bloom)
    ledWarm: makeLed(0xffbe73, 1.45),
    ledSoft: makeLed(0xffcf92, 1.15),
    ledBright: makeLed(0xffe4bd, 1.95),
    headlight: makeLed(0xfff5e4, 2.2),
    ledMaterials
  };

  return mats;
}

export function createDarkMaterials() {
  const base = createMaterials();

  const blackMarbleTex = createMarbleTexture({
    base: '#1d1f23',
    vein: '#9c8c78',
    vein2: '#393d45',
    tiles: 2,
    repeat: 4
  });

  const blackWallMarbleTex = createMarbleTexture({
    base: '#1a1b1f',
    vein: '#b8a082',
    vein2: '#31343b',
    tiles: 1,
    repeat: 1
  });

  const darkStonePair = createStackedStonePair(1.5, 3);
  const darkWalnutPair = createWoodSlatPair({
    wood: '#6b3e1e',
    dark: '#180c05',
    highlight: '#8c532a',
    slats: 14,
    repeatX: 2,
    repeatY: 1
  });
  const darkTileTex = createMarbleTexture({
    base: '#2b2d33',
    vein: '#474a52',
    vein2: '#222428',
    tiles: 4,
    repeat: 4
  });

  return {
    ...base,
    exteriorWall: new THREE.MeshStandardMaterial({
      color: 0x35383f,
      roughness: 0.84,
      metalness: 0.05
    }),
    interiorWall: new THREE.MeshStandardMaterial({
      color: 0x2a2d33,
      roughness: 0.82,
      metalness: 0.04
    }),
    ceiling: new THREE.MeshStandardMaterial({
      color: 0x23252a,
      roughness: 0.86,
      metalness: 0.02
    }),
    marbleFloor: new THREE.MeshPhysicalMaterial({
      map: darkTileTex,
      roughness: 0.16,
      metalness: 0.06,
      clearcoat: 0.65,
      clearcoatRoughness: 0.12,
      envMapIntensity: 0.95
    }),
    marbleFeature: new THREE.MeshPhysicalMaterial({
      map: blackWallMarbleTex,
      roughness: 0.18,
      metalness: 0.06,
      clearcoat: 0.6,
      clearcoatRoughness: 0.14,
      envMapIntensity: 0.9
    }),
    bathMarble: new THREE.MeshPhysicalMaterial({
      map: blackMarbleTex,
      roughness: 0.16,
      metalness: 0.06,
      clearcoat: 0.62,
      clearcoatRoughness: 0.12,
      envMapIntensity: 0.9
    }),
    terraceTile: new THREE.MeshStandardMaterial({
      map: darkTileTex,
      roughness: 0.56,
      metalness: 0.06
    }),
    stoneCladding: new THREE.MeshStandardMaterial({
      map: darkStonePair.map,
      bumpMap: darkStonePair.bumpMap,
      bumpScale: 0.05,
      color: 0x45464a,
      roughness: 0.88,
      metalness: 0.08
    }),
    woodSlat: new THREE.MeshStandardMaterial({
      map: darkWalnutPair.map,
      bumpMap: darkWalnutPair.bumpMap,
      bumpScale: 0.038,
      roughness: 0.48,
      metalness: 0.06
    }),
    creamFabric: new THREE.MeshStandardMaterial({
      color: 0x3a3c42,
      roughness: 0.9,
      metalness: 0.02
    }),
    beigeFabric: new THREE.MeshStandardMaterial({
      color: 0x56575c,
      roughness: 0.9,
      metalness: 0.02
    }),
    brownThrow: new THREE.MeshStandardMaterial({
      color: 0x26272b,
      roughness: 0.92,
      metalness: 0.0
    }),
    taupeCabinet: new THREE.MeshPhysicalMaterial({
      color: 0x212327,
      roughness: 0.34,
      metalness: 0.08,
      clearcoat: 0.35,
      clearcoatRoughness: 0.2
    }),
    quartzCounter: new THREE.MeshPhysicalMaterial({
      map: blackWallMarbleTex,
      roughness: 0.15,
      metalness: 0.06,
      clearcoat: 0.7,
      clearcoatRoughness: 0.1
    }),
    whiteQuartz: base.quartzCounter,
    ceramicWhite: new THREE.MeshPhysicalMaterial({
      color: 0x1a1c20,
      roughness: 0.16,
      metalness: 0.08,
      clearcoat: 0.75,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.0
    }),
    rug: new THREE.MeshStandardMaterial({
      map: createRugTexture('#45474d'),
      roughness: 0.95,
      metalness: 0.0
    })
  };
}
