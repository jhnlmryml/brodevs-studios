import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { CAMERA_POSES } from "@/lib/cameraPose";

function getViewportKey(width) {
   if (width < 640) return "mobile";
   if (width < 1024) return "tablet";
   return "desktop";
}

function getCameraPose(activeSection, viewportKey) {
   const sectionKey = CAMERA_POSES[activeSection] ? activeSection : "home";
   return CAMERA_POSES[sectionKey][viewportKey];
}

export function SceneDirector({ activeSection }) {
   const { camera: sceneCamera, size } = useThree();

   const viewportKey = useMemo(() => getViewportKey(size.width), [size.width]);
   const lookTarget = useRef(new THREE.Vector3(0, 0.9, 0));
   const masterTl = useRef(null);
   const hasInitialized = useRef(false);
   const cameraRef = useRef(null);
   const fovState = useRef({ value: 30 });

   useEffect(() => {
      cameraRef.current = sceneCamera;
      fovState.current.value = sceneCamera.fov;
   }, [sceneCamera]);

   useFrame(() => {
      const camera = cameraRef.current;
      if (!camera || !hasInitialized.current) return;
      camera.lookAt(lookTarget.current);
   });

   useEffect(() => {
      const camera = cameraRef.current;
      const pose = getCameraPose(activeSection, viewportKey);

      if (!camera || !pose) return;

      const [camX, camY, camZ] = pose.camera;
      const [targetX, targetY, targetZ] = pose.target;

      if (masterTl.current) {
         masterTl.current.kill();
         masterTl.current = null;
      }

      if (!hasInitialized.current) {
         camera.position.set(camX, camY, camZ);
         lookTarget.current.set(targetX, targetY, targetZ);
         fovState.current.value = pose.fov;
         camera.fov = fovState.current.value;
         camera.updateProjectionMatrix();
         hasInitialized.current = true;
         return undefined;
      }

      const tl = gsap.timeline({
         defaults: {
            ease: "power2.inOut",
            overwrite: "auto",
         },
      });

      tl.to(
         camera.position,
         {
            x: camX,
            y: camY,
            z: camZ,
            duration: 1.1,
         },
         0
      )
         .to(
            lookTarget.current,
            {
               x: targetX,
               y: targetY,
               z: targetZ,
               duration: 1.02,
            },
            0
         )
         .to(
            fovState.current,
            {
               value: pose.fov,
               duration: 0.9,
               onUpdate: () => {
                  const activeCamera = cameraRef.current;
                  if (!activeCamera) return;
                  activeCamera.fov = fovState.current.value;
                  activeCamera.updateProjectionMatrix();
               },
            },
            0
         );

      masterTl.current = tl;

      return () => {
         tl.kill();
         if (masterTl.current === tl) {
            masterTl.current = null;
         }
      };
   }, [activeSection, viewportKey]);

   return null;
}








// import {useFrame, useThree} from "@react-three/fiber";
// import {useEffect, useRef} from "react";
// import * as THREE from "three";
// import gsap from "gsap";
// import {CAMERA_POSES} from "@/lib/cameraPose";
//
//
// function getViewportKey(width) {
//    if (width < 640) return "mobile";
//    if (width < 1024) return "tablet";
//    return "desktop";
// }
//
// function getCameraPose(activeSection, width) {
//    const sectionKey = CAMERA_POSES[activeSection] ? activeSection : "home";
//    const viewportKey = getViewportKey(width);
//    return CAMERA_POSES[sectionKey][viewportKey];
// }
//
//
//
// export function SceneDirector({ activeSection }) {
//    const { camera: sceneCamera, size } = useThree();
//
//    const lookTarget = useRef(new THREE.Vector3(0, 0.9, 0));
//    const masterTl = useRef(null);
//    const hasInitialized = useRef(false);
//    const cameraRef = useRef(null);
//    const fovState = useRef({ value: 30 });
//
//    useEffect(() => {
//       cameraRef.current = sceneCamera;
//       fovState.current.value = sceneCamera.fov;
//    }, [sceneCamera]);
//
//    useFrame(() => {
//       const camera = cameraRef.current;
//       if (!camera) return;
//       camera.lookAt(lookTarget.current);
//    });
//
//    useEffect(() => {
//       const camera = cameraRef.current;
//       const pose = getCameraPose(activeSection, size.width);
//
//       if (!camera || !pose) return;
//
//       const [camX, camY, camZ] = pose.camera;
//       const [targetX, targetY, targetZ] = pose.target;
//
//       if (masterTl.current) {
//          masterTl.current.kill();
//          masterTl.current = null;
//       }
//
//       if (!hasInitialized.current) {
//          camera.position.set(camX, camY, camZ);
//          lookTarget.current.set(targetX, targetY, targetZ);
//
//          fovState.current.value = pose.fov;
//          camera.fov = fovState.current.value;
//          camera.updateProjectionMatrix();
//
//          hasInitialized.current = true;
//          return;
//       }
//
//       const tl = gsap.timeline({
//          defaults: {
//             ease: "power2.inOut",
//             overwrite: "auto",
//          },
//       });
//
//       tl.to(
//          camera.position,
//          {
//             x: camX,
//             y: camY,
//             z: camZ,
//             duration: 1.1,
//          },
//          0
//       )
//          .to(
//             lookTarget.current,
//             {
//                x: targetX,
//                y: targetY,
//                z: targetZ,
//                duration: 1.02,
//             },
//             0
//          )
//          .to(
//             fovState.current,
//             {
//                value: pose.fov,
//                duration: 0.9,
//                onUpdate: () => {
//                   const activeCamera = cameraRef.current;
//                   if (!activeCamera) return;
//                   activeCamera.fov = fovState.current.value;
//                   activeCamera.updateProjectionMatrix();
//                },
//             },
//             0
//          );
//
//       masterTl.current = tl;
//
//       return () => {
//          tl.kill();
//          if (masterTl.current === tl) {
//             masterTl.current = null;
//          }
//       };
//    }, [activeSection, size.width]);
//
//    return null;
// }
//
