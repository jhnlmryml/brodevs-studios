"use client";

import React, { useEffect, useMemo } from "react";
import { MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";

const FLOOR_REPEAT_X = 1.35;
const FLOOR_REPEAT_Y = 1.55;

function clamp(value, min, max) {
   return Math.max(min, Math.min(max, value));
}

function hash2D(x, y, seed = 0) {
   const n = Math.sin(x * 127.1 + y * 311.7 + seed * 91.7) * 43758.5453123;
   return n - Math.floor(n);
}

function applyTextureSettings(tex, { srgb = false } = {}) {
   if (srgb) {
      tex.colorSpace = THREE.SRGBColorSpace;
   }

   tex.wrapS = THREE.RepeatWrapping;
   tex.wrapT = THREE.RepeatWrapping;
   tex.repeat.set(FLOOR_REPEAT_X, FLOOR_REPEAT_Y);
   tex.magFilter = THREE.LinearFilter;
   tex.minFilter = THREE.LinearMipmapLinearFilter;
   tex.generateMipmaps = true;
   tex.needsUpdate = true;

   return tex;
}

function makeBaseMap(size = 512) {
   const data = new Uint8Array(size * size * 4);

   for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
         const i = (y * size + x) * 4;

         const n1 = hash2D(x * 0.008, y * 0.008, 1);
         const n2 = hash2D(x * 0.02, y * 0.02, 2);
         const n3 = hash2D(x * 0.045, y * 0.045, 3);

         const broad = n1 * 10 + n2 * 5 + n3 * 2;
         const shade = clamp(12 + broad, 10, 24);

         data[i] = shade;
         data[i + 1] = shade;
         data[i + 2] = shade;
         data[i + 3] = 255;
      }
   }

   return applyTextureSettings(
      new THREE.DataTexture(data, size, size, THREE.RGBAFormat),
      { srgb: true }
   );
}

function makeRoughnessMap(size = 512) {
   const data = new Uint8Array(size * size * 4);

   for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
         const i = (y * size + x) * 4;

         const n1 = hash2D(x * 0.006, y * 0.006, 11);
         const n2 = hash2D(x * 0.015, y * 0.015, 12);
         const n3 = hash2D(x * 0.03, y * 0.03, 13);

         const broad = n1 * 18 + n2 * 8 + n3 * 3;
         const value = clamp(34 + broad, 30, 56);

         data[i] = value;
         data[i + 1] = value;
         data[i + 2] = value;
         data[i + 3] = 255;
      }
   }

   return applyTextureSettings(
      new THREE.DataTexture(data, size, size, THREE.RGBAFormat)
   );
}

function makeNormalMap(size = 512) {
   const data = new Uint8Array(size * size * 4);

   const sampleHeight = (x, y) => {
      const n1 = hash2D(x * 0.007, y * 0.007, 21);
      const n2 = hash2D(x * 0.018, y * 0.018, 22);
      const n3 = hash2D(x * 0.035, y * 0.035, 23);

      return n1 * 0.7 + n2 * 0.22 + n3 * 0.08;
   };

   for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
         const i = (y * size + x) * 4;

         const left = sampleHeight(x - 1, y);
         const right = sampleHeight(x + 1, y);
         const up = sampleHeight(x, y - 1);
         const down = sampleHeight(x, y + 1);

         const dx = right - left;
         const dy = down - up;

         const nx = clamp(128 + dx * 8, 0, 255);
         const ny = clamp(128 + dy * 8, 0, 255);
         const nz = 255;

         data[i] = nx;
         data[i + 1] = ny;
         data[i + 2] = nz;
         data[i + 3] = 255;
      }
   }

   return applyTextureSettings(
      new THREE.DataTexture(data, size, size, THREE.RGBAFormat)
   );
}

export function ReflectiveFloor({ reflectionResolution = 2048, ...props }) {
   const baseMap = useMemo(() => makeBaseMap(512), []);
   const roughnessMap = useMemo(() => makeRoughnessMap(512), []);
   const normalMap = useMemo(() => makeNormalMap(512), []);
   const normalScale = useMemo(() => new THREE.Vector2(0.07, 0.07), []);

   useEffect(() => {
      return () => {
         baseMap.dispose();
         roughnessMap.dispose();
         normalMap.dispose();
      };
   }, [baseMap, roughnessMap, normalMap]);

   return (
      <mesh
         {...props}
         rotation={[-Math.PI / 2, 0, 0]}
         position={[0, 0.48, 0]}
         receiveShadow
         renderOrder={-1}
      >
         <planeGeometry args={[35.6, 42.7]} />

         <MeshReflectorMaterial
            side={THREE.DoubleSide}
            map={baseMap}
            roughnessMap={roughnessMap}
            normalMap={normalMap}
            normalScale={normalScale}
            resolution={reflectionResolution}
            mirror={0.94}
            blur={[34, 10]}
            mixBlur={0.22}
            mixStrength={38}
            mixContrast={1.2}
            roughness={0.16}
            metalness={0.03}
            color="#ffffff"
            envMapIntensity={0.035}
            depthScale={0.01}
            minDepthThreshold={0.9}
            maxDepthThreshold={1.04}
            reflectorOffset={0.002}
            dithering
         />
      </mesh>
   );
}









// "use client";
//
// import React, { useMemo } from "react";
// import { MeshReflectorMaterial } from "@react-three/drei";
// import * as THREE from "three";
//
// const FLOOR_REPEAT_X = 1.35;
// const FLOOR_REPEAT_Y = 1.55;
//
// function clamp(value, min, max) {
//    return Math.max(min, Math.min(max, value));
// }
//
// function hash2D(x, y, seed = 0) {
//    const n = Math.sin(x * 127.1 + y * 311.7 + seed * 91.7) * 43758.5453123;
//    return n - Math.floor(n);
// }
//
// function applyTextureSettings(tex, { srgb = false } = {}) {
//    if (srgb) {
//       tex.colorSpace = THREE.SRGBColorSpace;
//    }
//
//    tex.wrapS = THREE.RepeatWrapping;
//    tex.wrapT = THREE.RepeatWrapping;
//    tex.repeat.set(FLOOR_REPEAT_X, FLOOR_REPEAT_Y);
//    tex.magFilter = THREE.LinearFilter;
//    tex.minFilter = THREE.LinearMipmapLinearFilter;
//    tex.generateMipmaps = true;
//    tex.needsUpdate = true;
//
//    return tex;
// }
//
// function makeBaseMap(size = 512) {
//    const data = new Uint8Array(size * size * 4);
//
//    for (let y = 0; y < size; y++) {
//       for (let x = 0; x < size; x++) {
//          const i = (y * size + x) * 4;
//
//          const n1 = hash2D(x * 0.008, y * 0.008, 1);
//          const n2 = hash2D(x * 0.02, y * 0.02, 2);
//          const n3 = hash2D(x * 0.045, y * 0.045, 3);
//
//          const broad = n1 * 10 + n2 * 5 + n3 * 2;
//          const shade = clamp(12 + broad, 10, 24);
//
//          data[i] = shade;
//          data[i + 1] = shade;
//          data[i + 2] = shade;
//          data[i + 3] = 255;
//       }
//    }
//
//    return applyTextureSettings(
//       new THREE.DataTexture(data, size, size, THREE.RGBAFormat),
//       { srgb: true }
//    );
// }
//
// function makeRoughnessMap(size = 512) {
//    const data = new Uint8Array(size * size * 4);
//
//    for (let y = 0; y < size; y++) {
//       for (let x = 0; x < size; x++) {
//          const i = (y * size + x) * 4;
//
//          const n1 = hash2D(x * 0.006, y * 0.006, 11);
//          const n2 = hash2D(x * 0.015, y * 0.015, 12);
//          const n3 = hash2D(x * 0.03, y * 0.03, 13);
//
//          // darker = smoother / wetter
//          const broad = n1 * 18 + n2 * 8 + n3 * 3;
//          const value = clamp(34 + broad, 30, 56);
//
//          data[i] = value;
//          data[i + 1] = value;
//          data[i + 2] = value;
//          data[i + 3] = 255;
//       }
//    }
//
//    return applyTextureSettings(
//       new THREE.DataTexture(data, size, size, THREE.RGBAFormat)
//    );
// }
//
// function makeNormalMap(size = 512) {
//    const data = new Uint8Array(size * size * 4);
//
//    const sampleHeight = (x, y) => {
//       const n1 = hash2D(x * 0.007, y * 0.007, 21);
//       const n2 = hash2D(x * 0.018, y * 0.018, 22);
//       const n3 = hash2D(x * 0.035, y * 0.035, 23);
//
//       return n1 * 0.7 + n2 * 0.22 + n3 * 0.08;
//    };
//
//    for (let y = 0; y < size; y++) {
//       for (let x = 0; x < size; x++) {
//          const i = (y * size + x) * 4;
//
//          const left = sampleHeight(x - 1, y);
//          const right = sampleHeight(x + 1, y);
//          const up = sampleHeight(x, y - 1);
//          const down = sampleHeight(x, y + 1);
//
//          const dx = right - left;
//          const dy = down - up;
//
//          const nx = clamp(128 + dx * 8, 0, 255);
//          const ny = clamp(128 + dy * 8, 0, 255);
//          const nz = 255;
//
//          data[i] = nx;
//          data[i + 1] = ny;
//          data[i + 2] = nz;
//          data[i + 3] = 255;
//       }
//    }
//
//    return applyTextureSettings(
//       new THREE.DataTexture(data, size, size, THREE.RGBAFormat)
//    );
// }
//
// export function ReflectiveFloor(props) {
//    const baseMap = useMemo(() => makeBaseMap(512), []);
//    const roughnessMap = useMemo(() => makeRoughnessMap(512), []);
//    const normalMap = useMemo(() => makeNormalMap(512), []);
//
//    return (
//       <mesh
//          {...props}
//          rotation={[-Math.PI / 2, 0, 0]}
//          position={[0, 0.48, 0]}
//          receiveShadow
//          renderOrder={-1}
//       >
//          <planeGeometry args={[35.6, 42.7]} />
//
//          <MeshReflectorMaterial
//             side={THREE.DoubleSide}
//             map={baseMap}
//             roughnessMap={roughnessMap}
//             normalMap={normalMap}
//             normalScale={new THREE.Vector2(0.07, 0.07)}
//             resolution={2048}
//             mirror={0.94}
//             blur={[34, 10]}
//             mixBlur={0.22}
//             mixStrength={38}
//             mixContrast={1.2}
//             roughness={0.16}
//             metalness={0.03}
//             color="#ffffff"
//             envMapIntensity={0.035}
//             depthScale={0.01}
//             minDepthThreshold={0.9}
//             maxDepthThreshold={1.04}
//             reflectorOffset={0.002}
//             dithering
//          />
//       </mesh>
//    );
// }