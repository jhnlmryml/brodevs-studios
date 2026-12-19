"use client";

import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import SceneLights from "@/components/lights/SceneLights";
import { BASE_SCENE_TRANSFORM } from "@/lib/cameraPose";
import { ReflectiveFloor } from "@/components/models/ReflectiveFloor";
import { Bloom, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import { SceneDirector } from "@/lib/sceneDirector";
// import { Studios } from "@/components/models/Studios";
import { Model } from "@/components/models/BrodevsStudios";


function SceneReady({ onReady }) {
   const hasCalledRef = useRef(false);

   useEffect(() => {
      if (hasCalledRef.current) return;
      hasCalledRef.current = true;
      onReady?.();
   }, [onReady]);

   return null;
}

function useCanvasQuality() {
   const [quality, setQuality] = useState({
      dpr: [1, 1.5],
      antialias: true,
      reflectionResolution: 2048,
   });

   useEffect(() => {
      const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
      const lowMemory = typeof navigator !== "undefined" && typeof navigator.deviceMemory === "number"
         ? navigator.deviceMemory <= 4
         : false;

      const nextQuality = coarsePointer || lowMemory
         ? {
            dpr: [1, 1.25],
            antialias: !lowMemory,
            reflectionResolution: 1024,
         }
         : {
            dpr: [1, 1.5],
            antialias: true,
            reflectionResolution: 2048,
         };

      const frame = window.requestAnimationFrame(() => setQuality(nextQuality));
      return () => window.cancelAnimationFrame(frame);
   }, []);

   return quality;
}

export function BackgroundCanvas({ activeSection, onSceneReady, selectedVideo }) {
   const quality = useCanvasQuality();
   const resizeConfig = useMemo(
      () => ({
         debounce: {
            resize: 80,
            scroll: 0,
         },
      }),
      []
   );

   return (
      <div className="fixed inset-0 z-0">
         <Canvas
            dpr={quality.dpr}
            shadows
            resize={resizeConfig}
            performance={{ min: 0.5 }}
            gl={{
               antialias: quality.antialias,
               alpha: true,
               depth: true,
               stencil: false,
               powerPreference: "high-performance",
               preserveDrawingBuffer: false,
            }}
            onCreated={({ gl }) => {
               gl.shadowMap.enabled = true;
               gl.shadowMap.type = THREE.PCFShadowMap;
            }}
            camera={{
               position: [-4.891, 1.252, -0.98],
               fov: 30,
               near: 0.1,
               far: 100,
            }}
         >
            <color attach="background" args={["#050505"]} />
            <fog attach="fog" args={["#050505", 10, 100]} />

            <Suspense fallback={null}>
               <SceneLights />
               <SceneDirector activeSection={activeSection} />

               <group
                  position={BASE_SCENE_TRANSFORM.position}
                  rotation={BASE_SCENE_TRANSFORM.rotation}
                  scale={BASE_SCENE_TRANSFORM.scale}
               >
                  <ReflectiveFloor reflectionResolution={quality.reflectionResolution} />
                  {/* <Studios selectedVideo={selectedVideo} /> */}
                  <Model selectedVideo={selectedVideo} />
               </group>

               <SceneReady onReady={onSceneReady} />

               <EffectComposer multisampling={0}>
                  <Bloom mipmapBlur luminanceThreshold={1} intensity={0.002} />
                  <Noise opacity={0.002} />
                  <Vignette eskil={false} offset={0.14} darkness={0.008} />
               </EffectComposer>
            </Suspense>
         </Canvas>
      </div>
   );
}










// import {Canvas} from "@react-three/fiber";
// import * as THREE from "three";
// import React, {Suspense, useEffect} from "react";
// import SceneLights from "@/components/lights/SceneLights";
// import {BASE_SCENE_TRANSFORM} from "@/lib/cameraPose";
// import {ReflectiveFloor} from "@/components/models/ReflectiveFloor";
// import {Bloom, EffectComposer, Noise, Vignette} from "@react-three/postprocessing";
// import {SceneDirector} from "@/lib/sceneDirector";
// import {Studios} from "@/components/models/Studios";
//
// function SceneReady({ onReady }) {
//    useEffect(() => {
//       onReady?.();
//    }, [onReady]);
//
//    return null;
// }
//
//
// export function BackgroundCanvas({ activeSection, onSceneReady, selectedVideo }) {
//    return (
//       <div className="fixed inset-0 z-0">
//          <Canvas
//             dpr={[1, 1.5]}
//             shadows
//             gl={{
//                antialias: true,
//                alpha: true,
//                powerPreference: "high-performance",
//             }}
//             onCreated={({ gl }) => {
//                gl.shadowMap.enabled = true;
//                gl.shadowMap.type = THREE.PCFSoftShadowMap;
//             }}
//             camera={{
//                position: [-4.891, 1.252, -0.98],
//                fov: 30,
//                near: 0.1,
//                far: 100,
//             }}
//          >
//             <color attach="background" args={["#050505"]} />
//             <fog attach="fog" args={["#050505", 10, 100]} />
//
//             <Suspense fallback={null}>
//                <SceneLights />
//                <SceneDirector activeSection={activeSection} />
//
//                <group
//                   position={BASE_SCENE_TRANSFORM.position}
//                   rotation={BASE_SCENE_TRANSFORM.rotation}
//                   scale={BASE_SCENE_TRANSFORM.scale}
//                >
//                   <ReflectiveFloor />
//                   <Studios selectedVideo={selectedVideo} />
//                </group>
//
//                <SceneReady onReady={onSceneReady} />
//
//                <EffectComposer multisampling={0}>
//                   <Bloom mipmapBlur luminanceThreshold={1} intensity={0.002} />
//                   <Noise opacity={0.002} />
//                   <Vignette eskil={false} offset={0.14} darkness={0.008} />
//                </EffectComposer>
//             </Suspense>
//          </Canvas>
//       </div>
//    );
// }
