import * as THREE from "three";
import React, {useEffect, useMemo, useRef} from "react";
import {useFrame} from "@react-three/fiber";

function createSmokeTexture() {
   const size = 256;
   const canvas = document.createElement("canvas");
   canvas.width = size;
   canvas.height = size;

   const ctx = canvas.getContext("2d");
   const cx = size / 2;
   const cy = size / 2;

   ctx.clearRect(0, 0, size, size);

   const base = ctx.createRadialGradient(cx, cy, size * 0.06, cx, cy, size * 0.48);
   base.addColorStop(0, "rgba(255,255,255,0.16)");
   base.addColorStop(0.2, "rgba(245,245,245,0.14)");
   base.addColorStop(0.42, "rgba(215,215,215,0.10)");
   base.addColorStop(0.68, "rgba(150,150,150,0.06)");
   base.addColorStop(1, "rgba(0,0,0,0)");

   ctx.fillStyle = base;
   ctx.fillRect(0, 0, size, size);

   for (let i = 0; i < 140; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.sqrt(Math.random()) * size * 0.36;
      const x = cx + Math.cos(angle) * dist;
      const y = cy + Math.sin(angle) * dist;
      const r = size * (0.03 + Math.random() * 0.11);
      const alpha = 0.012 + Math.random() * 0.04;
      const g = 185 + Math.floor(Math.random() * 55);

      ctx.beginPath();
      ctx.fillStyle = `rgba(${g}, ${g}, ${g}, ${alpha})`;
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
   }

   const texture = new THREE.CanvasTexture(canvas);
   texture.needsUpdate = true;
   texture.generateMipmaps = true;
   texture.minFilter = THREE.LinearMipmapLinearFilter;
   texture.magFilter = THREE.LinearFilter;
   texture.wrapS = THREE.ClampToEdgeWrapping;
   texture.wrapT = THREE.ClampToEdgeWrapping;

   return texture;
}

export function BurnoutSmoke({
                         activeRef,
                         carRootRef,
                         emitterRefs,
                         particlesPerEmitter = 90,
                      }) {
   const totalParticles = emitterRefs.length * particlesPerEmitter;
   const spriteRefs = useRef([]);
   const spawnAccumulator = useRef(0);

   const smokeTexture = useMemo(() => createSmokeTexture(), []);

   useEffect(() => {
      return () => {
         smokeTexture.dispose();
      };
   }, [smokeTexture]);

   const particles = useRef(
      Array.from({length: totalParticles}, (_, i) => ({
         emitterIndex: i % Math.max(emitterRefs.length, 1),
         active: false,
         age: 0,
         life: 0,
         position: new THREE.Vector3(),
         velocity: new THREE.Vector3(),
         floorY: 0,
         startScale: 0.18,
         endScale: 2.2,
         opacity: 0.18,
         rotation: 0,
         spin: 0,
         drag: 0.985,
         lift: 0.03,
      }))
   );

   const tempEmitterPos = useMemo(() => new THREE.Vector3(), []);
   const tempOtherEmitterPos = useMemo(() => new THREE.Vector3(), []);
   const tempRearMid = useMemo(() => new THREE.Vector3(), []);
   const tempCarCenter = useMemo(() => new THREE.Vector3(), []);
   const tempRearDir = useMemo(() => new THREE.Vector3(), []);
   const tempSideDir = useMemo(() => new THREE.Vector3(), []);
   const tempVel = useMemo(() => new THREE.Vector3(), []);
   const worldUp = useMemo(() => new THREE.Vector3(0, 1, 0), []);

   const spawnParticle = (emitterIndex) => {
      const emitter = emitterRefs[emitterIndex]?.current;
      const otherEmitter = emitterRefs[emitterIndex === 0 ? 1 : 0]?.current;
      const carRoot = carRootRef.current;

      if (!emitter || !carRoot) return;

      let slot = particles.current.find(
         (p) => !p.active && p.emitterIndex === emitterIndex
      );

      if (!slot) {
         slot =
            particles.current.find((p) => p.emitterIndex === emitterIndex) ||
            particles.current[0];
      }

      emitter.getWorldPosition(tempEmitterPos);
      carRoot.getWorldPosition(tempCarCenter);

      if (otherEmitter) {
         otherEmitter.getWorldPosition(tempOtherEmitterPos);
         tempRearMid.copy(tempEmitterPos).add(tempOtherEmitterPos).multiplyScalar(0.5);
      } else {
         tempRearMid.copy(tempEmitterPos);
      }

      // actual rear direction from car center to rear axle midpoint
      tempRearDir.copy(tempRearMid).sub(tempCarCenter);
      tempRearDir.setY(0);

      if (tempRearDir.lengthSq() < 0.0001) {
         tempRearDir.set(-1, 0, 0);
      } else {
         tempRearDir.normalize();
      }

      // sideways spread from rear midpoint toward wheel
      tempSideDir.copy(tempEmitterPos).sub(tempRearMid);
      tempSideDir.setY(0);

      if (tempSideDir.lengthSq() < 0.0001) {
         tempSideDir.set(emitterIndex === 0 ? -1 : 1, 0, 0);
      } else {
         tempSideDir.normalize();
      }

      const isDenseContactSmoke = Math.random() < 0.55;
      const isLargeTrailSmoke = Math.random() > 0.72;

      const contactDrop = isDenseContactSmoke ? -1.28 : -1.22;
      const rearPush = isDenseContactSmoke ? 0.03 : 0.08;
      const sidePush = (Math.random() - 0.15) * (isDenseContactSmoke ?  -1.12 : -1.22);

      slot.active = true;
      slot.age = 0;
      slot.life =
         (isDenseContactSmoke ? 0.95 : 1.35) +
         Math.random() * (isDenseContactSmoke ? 0.6 : 1.05) +
         (isLargeTrailSmoke ? 0.45 : 0);

      slot.position
         .copy(tempEmitterPos)
         .addScaledVector(worldUp, -contactDrop)
         .addScaledVector(tempRearDir, rearPush)
         .addScaledVector(tempSideDir, sidePush)
         .add(new THREE.Vector3(-1.12, -0.6, -0.5));

      slot.floorY = slot.position.y;

      tempVel
         .copy(tempRearDir)
         .multiplyScalar(
            isDenseContactSmoke
               ? 0.18 + Math.random() * 0.12
               : 0.28 + Math.random() * 0.24
         )
         .addScaledVector(
            tempSideDir,
            (emitterIndex === 0 ? -1 : 1) *
            (isDenseContactSmoke ? 0.05 + Math.random() * 0.06 : 0.08 + Math.random() * 0.14)
         )
         .addScaledVector(
            worldUp,
            isDenseContactSmoke
               ? 0.03 + Math.random() * 0.03
               : 0.06 + Math.random() * 0.08
         );

      slot.velocity.copy(tempVel);

      slot.startScale = isDenseContactSmoke ? 0.014 + Math.random() * 0.05 : 0.0018 + Math.random() * 0.008;

      slot.endScale =
         (isDenseContactSmoke ? 0.9 + Math.random() * 0.35 : 1.1 + Math.random() * 1.65) +
         (isLargeTrailSmoke ? 0.55 : 0);

      slot.opacity =
         (isDenseContactSmoke ? 0.8 : 0.5) +
         Math.random() * (isDenseContactSmoke ? 0.09 : 0.08);

      slot.rotation = Math.random() * Math.PI * 2;
      slot.spin = (Math.random() - 0.5) * 0.22;
      slot.drag = isDenseContactSmoke ? 0.978 + Math.random() * 0.008 : 0.984 + Math.random() * 0.01;
      slot.lift = isDenseContactSmoke ? 0.012 + Math.random() * 0.012 : 0.024 + Math.random() * 0.02;
   };

   useFrame((_, delta) => {
      const active = activeRef?.current ?? true;

      if (active) {
         spawnAccumulator.current += delta * 32;

         while (spawnAccumulator.current >= 1) {
            spawnAccumulator.current -= 1;

            for (let i = 0; i < emitterRefs.length; i += 1) {
               spawnParticle(i);
               spawnParticle(i);

               if (Math.random() > 0.18) spawnParticle(i);
               if (Math.random() > 0.48) spawnParticle(i);
            }
         }
      }

      for (let i = 0; i < particles.current.length; i += 1) {
         const particle = particles.current[i];
         const sprite = spriteRefs.current[i];

         if (!sprite) continue;

         if (!particle.active) {
            sprite.visible = false;
            continue;
         }

         particle.age += delta;
         const t = particle.age / particle.life;

         if (t >= 1) {
            particle.active = false;
            sprite.visible = false;
            continue;
         }

         particle.velocity.y += particle.lift * delta;
         particle.velocity.multiplyScalar(Math.pow(particle.drag, delta * 60));
         particle.position.addScaledVector(particle.velocity, delta);

         // keep low smoke hugging the floor a bit
         particle.position.y = Math.max(particle.position.y, particle.floorY - 0.015);

         const fadeIn = Math.min(t / 0.08, 1);
         const fadeOut = Math.pow(1 - t, 1.25);
         const opacity = fadeIn * fadeOut * particle.opacity;

         const scale = THREE.MathUtils.lerp(
            particle.startScale,
            particle.endScale,
            1 - Math.pow(1 - t, 1.8)
         );

         sprite.visible = true;
         sprite.position.copy(particle.position);
         sprite.scale.set(scale, scale * 0.86, scale);
         sprite.material.opacity = opacity;
         sprite.material.rotation = particle.rotation + particle.spin * particle.age;
      }
   });

   return (
      <group renderOrder={30}>
         {Array.from({length: totalParticles}).map((_, index) => (
            <sprite
               key={index}
               ref={(node) => {
                  spriteRefs.current[index] = node;
               }}
               frustumCulled={false}
            >
               <spriteMaterial
                  map={smokeTexture}
                  transparent
                  opacity={0}
                  depthWrite={false}
                  depthTest={true}
                  blending={THREE.NormalBlending}
                  color="#efefef"
                  toneMapped={false}
               />
            </sprite>
         ))}
      </group>
   );
}

