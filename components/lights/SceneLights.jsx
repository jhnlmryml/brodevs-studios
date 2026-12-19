"use client";

import React, {useEffect, useRef} from "react";
import {RectAreaLightUniformsLib} from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";

function TargetedSpotLight({position, target, ...props}) {
   const lightRef = useRef(null);
   const targetRef = useRef(null);

   useEffect(() => {
      if (!lightRef.current || !targetRef.current) return;
      lightRef.current.target = targetRef.current;
      targetRef.current.updateMatrixWorld();
   }, [target]);

   return (
      <>
         <spotLight ref={lightRef} position={position} {...props} />
         <object3D ref={targetRef} position={target}/>
      </>
   );
}

export default function SceneLights() {
   useEffect(() => {
      RectAreaLightUniformsLib.init();
   }, []);

   return (
      <>
         <rectAreaLight
            position={[4.56, 2.08, 19.48]}
            rotation={[0.01, 0.26, 0]}
            width={5.3}
            height={5.46}
            intensity={0.55}
            color="#f1fcfe"
         />

         <TargetedSpotLight
            position={[-1.97, 2.3, 9]}
            target={[2.01, -0.6, 4.98]}
            intensity={60}
            color="#f1fcfe"
            // castShadow
            angle={0.746}
            penumbra={1}
            distance={100}
            decay={2.15}
         />

         <TargetedSpotLight
            position={[5.09, 2.47, 6.99]}
            target={[-0.6, -0.84, 5.15]}
            intensity={34.62}
            color="#f1fcfe"
            // castShadow
            angle={0.519}
            penumbra={1}
            distance={0}
            decay={1.23}
         />

         <TargetedSpotLight
            position={[4, 3, -1.9]}
            target={[1, -0.91, 5.99]}
            intensity={60}
            color="#f1fcfe"
            // castShadow
            angle={0.519}
            penumbra={1}
            distance={0}
            decay={1.53}
         />

         <TargetedSpotLight
            position={[-5.09, 3.04, 0.35]}
            target={[3.14, 0, 5.99]}
            intensity={10}
            color="#f1fcfe"
            castShadow
            angle={0.328}
            penumbra={1}
            distance={0}
            decay={1.23}
         />

         <pointLight
            position={[1.12, 3, 5]}
            intensity={10.54}
            color="#f1fcfe"
            // castShadow
            distance={33.8}
            decay={1.69}
         />

         <pointLight position={[-3.55, 0.83, 0.69]} intensity={5.71} color="#d1faff" distance={7.1} decay={0.5}/>

         <pointLight position={[6.71, 3.19, 5.08]} intensity={29.71} color="#0047FF" distance={5.5} decay={0.1}/>
         <pointLight position={[-2.91, 2.11, 8]} intensity={10.71} color="#0047FF" distance={5.7} decay={0.14}/>

         <pointLight position={[1.23, 4.31, 19.3]} intensity={1.71} color="#0047FF" distance={2.4} decay={1}/>
         <pointLight position={[7.69, 4.31, 17.67]} intensity={3.43} color="#0047FF" distance={2.4} decay={1}/>
      </>
   )
      ;
}
