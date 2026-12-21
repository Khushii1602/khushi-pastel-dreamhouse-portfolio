import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function DollModel({ waving, setWaving }) {
const doll = useRef();
const arm = useRef();
const eyes = useRef();
const hairGroup = useRef();
const leftLeg = useRef();
const rightLeg = useRef();;

  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (doll.current) {
      // Bob around the resting height instead of overwriting it
      doll.current.position.y = -1.48 + Math.sin(t * 1.5) * 0.035;
      doll.current.rotation.y =
        Math.sin(t * 0.55) * 0.07 + (hovered ? 0.2 : 0);
      doll.current.rotation.z = hovered ? -0.025 : 0;
    }

    if (arm.current) {
      const target = waving
        ? -1.15 + Math.sin(t * 10) * 0.35
        : -0.12 + Math.sin(t * 1.5) * 0.025;

      arm.current.rotation.z = THREE.MathUtils.lerp(
        arm.current.rotation.z,
        target,
        0.12
      );
    }

    if (eyes.current) {
      // Gentle automatic blink approximately every few seconds
      const blink = Math.pow(
        Math.max(0, Math.sin(t * 1.35 - 1.2)),
        45
      );

      eyes.current.scale.y = Math.max(0.08, 1 - blink * 0.92);
    }

    if (hairGroup.current) {
      hairGroup.current.rotation.z = Math.sin(t * 1.2) * 0.012;
    }
  });

  const skin = '#f5cbb9';
  const hair = '#49302f';
  const pink = '#ec9fc3';
  const deepPink = '#c878a1';
  const cream = '#fff3f7';

  const clickWave = (event) => {
    event.stopPropagation();
    setWaving(true);
    window.setTimeout(() => setWaving(false), 2200);
  };

  return (
    <group
      ref={doll}
      position={[0, -1.48, 0]}
      scale={0.88}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={clickWave}
    >
      
{/* SIMPLE, SMOOTH BRUNETTE HAIR */}
<group ref={hairGroup}>

  {/* Full hair at the back */}
  <mesh position={[0, 1.92, -0.16]} scale={[0.54, 0.82, 0.32]}>
    <sphereGeometry args={[1, 48, 48]} />
    <meshStandardMaterial color="#49302f" roughness={0.32} />
  </mesh>

  {/* Smooth hair on the left */}
  <mesh
    position={[-0.40, 1.77, -0.005]}
    rotation={[0, 0, -0.04]}
    scale={[1, 1.25, 0.82]}
  >
    <capsuleGeometry args={[0.105, 0.62, 12, 24]} />
    <meshStandardMaterial color="#49302f" roughness={0.3} />
  </mesh>

  {/* Smooth hair on the right */}
  <mesh
    position={[0.40, 1.77, -0.005]}
    rotation={[0, 0, 0.04]}
    scale={[1, 1.25, 0.82]}
  >
    <capsuleGeometry args={[0.105, 0.62, 12, 24]} />
    <meshStandardMaterial color="#49302f" roughness={0.3} />
  </mesh>

  {/* Soft rounded fringe */}
  <mesh
    position={[0, 2.29, 0.28]}
    scale={[0.83, 0.23, 0.29]}
  >
    <sphereGeometry args={[0.42, 48, 32]} />
    <meshStandardMaterial color="#49302f" roughness={0.28} />
  </mesh>

</group>




      {/* =================================
          HEAD
      ================================= */}

      <mesh position={[0, 2.03, 0]}>
        <sphereGeometry args={[0.43, 64, 64]} />
        <meshStandardMaterial color={skin} roughness={0.55} />
      </mesh>

      {/* Hair crown */}
      <mesh position={[0, 2.25, -0.015]} scale={[1.08, 0.83, 1.02]}>
        <sphereGeometry args={[0.43, 48, 40]} />
        <meshStandardMaterial color={hair} roughness={0.24} />
      </mesh>

      {/* Soft fringe */}
      <mesh
        position={[0, 2.29, 0.28]}
        scale={[0.83, 0.24, 0.30]}
      >
        <sphereGeometry args={[0.42, 40, 32]} />
        <meshStandardMaterial color="#553631" roughness={0.25} />
      </mesh>

      {/* Face eyes */}
      <group ref={eyes}>
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.15, 2.08, 0.365]}>
            <mesh scale={[0.075, 0.105, 0.04]}>
              <sphereGeometry args={[1, 32, 32]} />
              <meshStandardMaterial color="#fffaf8" />
            </mesh>

            <mesh position={[0, 0, 0.031]} scale={[0.04, 0.065, 0.022]}>
              <sphereGeometry args={[1, 24, 24]} />
              <meshStandardMaterial color="#60443d" />
            </mesh>

            <mesh position={[0, 0.025, 0.05]} scale={0.016}>
              <sphereGeometry args={[1, 20, 20]} />
              <meshBasicMaterial color="white" />
            </mesh>

            {/* Eyelash line */}
            <mesh
              position={[0, 0.095, 0.018]}
              rotation={[0, 0, side * -0.08]}
              scale={[0.083, 0.012, 0.015]}
            >
              <sphereGeometry args={[1, 20, 20]} />
              <meshStandardMaterial color="#513632" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Eyebrows */}
      {[-1, 1].map((side) => (
        <mesh
          key={`brow-${side}`}
          position={[side * 0.15, 2.205, 0.37]}
          rotation={[0, 0, side * -0.12]}
          scale={[0.075, 0.016, 0.018]}
        >
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#65413d" />
        </mesh>
      ))}

      {/* Nose */}
      <mesh position={[0, 1.98, 0.414]} scale={[0.04, 0.05, 0.04]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#eab39f" />
      </mesh>

      {/* Cheeks */}
      {[-1, 1].map((side) => (
        <mesh
          key={`cheek-${side}`}
          position={[side * 0.26, 1.94, 0.32]}
          scale={[0.085, 0.045, 0.02]}
        >
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial color="#ed9daf" transparent opacity={0.4} />
        </mesh>
      ))}

      {/* Smile */}
      <mesh
        position={[0, 1.88, 0.397]}
        rotation={[0, 0, Math.PI]}
        scale={[0.075, 0.028, 0.015]}
      >
        <torusGeometry args={[1, 0.32, 8, 24, Math.PI]} />
        <meshStandardMaterial color="#b65d71" />
      </mesh>

      {/* Pearl earrings */}
      {[-1, 1].map((side) => (
        <mesh
          key={`ear-${side}`}
          position={[side * 0.41, 1.95, 0.02]}
          scale={0.045}
        >
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#fff0d5" metalness={0.25} />
        </mesh>
      ))}

      {/* =================================
          NECK AND FASHION BODY
      ================================= */}

      <mesh position={[0, 1.55, 0]}>
        <cylinderGeometry args={[0.105, 0.12, 0.23, 32]} />
        <meshStandardMaterial color={skin} />
      </mesh>

      <mesh position={[0, 1.18, 0]} scale={[1, 1, 0.85]}>
        <capsuleGeometry args={[0.18, 0.36, 8, 32]} />
        <meshStandardMaterial color={skin} />
      </mesh>

      {/* Shoulder shapes */}
      {[-1, 1].map((side) => (
        <mesh
          key={`shoulder-${side}`}
          position={[side * 0.19, 1.34, 0]}
          scale={[0.13, 0.13, 0.13]}
        >
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      ))}

      {/* Pink fitted top */}
      <mesh position={[0, 1.16, 0]}>
        <capsuleGeometry args={[0.205, 0.23, 8, 32]} />
        <meshStandardMaterial color={pink} roughness={0.36} />
      </mesh>

      {/* Neckline */}
      <mesh position={[0, 1.34, 0]}>
        <torusGeometry args={[0.13, 0.024, 12, 32]} />
        <meshStandardMaterial color={cream} />
      </mesh>

      {/* Decorative bow */}
      <mesh position={[0, 1.29, 0.19]} scale={0.065}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color={cream} />
      </mesh>

      {[-1, 1].map((side) => (
        <mesh
          key={`bow-${side}`}
          position={[side * 0.07, 1.29, 0.19]}
          rotation={[0, 0, side * 0.4]}
          scale={[0.1, 0.055, 0.035]}
        >
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color={cream} />
        </mesh>
      ))}

      {/* Waist belt */}
      <mesh position={[0, 0.99, 0]}>
        <cylinderGeometry args={[0.215, 0.22, 0.085, 40]} />
        <meshStandardMaterial color={deepPink} />
      </mesh>

      {/* Gold belt buckle */}
      <mesh position={[0, 0.99, 0.225]}>
        <boxGeometry args={[0.08, 0.06, 0.025]} />
        <meshStandardMaterial
          color="#f8dfb6"
          metalness={0.55}
          roughness={0.25}
        />
      </mesh>

      {/* Pleated skirt */}
      <mesh position={[0, 0.76, 0]}>
        <cylinderGeometry args={[0.22, 0.43, 0.43, 64, 1, false]} />
        <meshStandardMaterial
          color={pink}
          roughness={0.38}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Skirt pleats */}
      {Array.from({ length: 18 }).map((_, i) => {
        const angle = (i / 18) * Math.PI * 2;

        return (
          <mesh
            key={`pleat-${i}`}
            position={[
              Math.sin(angle) * 0.32,
              0.76,
              Math.cos(angle) * 0.32
            ]}
            rotation={[0, angle, 0]}
          >
            <boxGeometry args={[0.014, 0.30, 0.014]} />
            <meshStandardMaterial color="#f8d1e2" />
          </mesh>
        );
      })}

      <mesh position={[0, 0.55, 0]}>
        <torusGeometry args={[0.405, 0.018, 8, 64]} />
        <meshStandardMaterial color="#f8d6e5" />
      </mesh>

      {/* =================================
          ARMS
      ================================= */}

      <group position={[-0.25, 1.34, 0]}>
        <mesh position={[0, -0.24, 0]} rotation={[0, 0, -0.12]}>
          <capsuleGeometry args={[0.073, 0.42, 8, 20]} />
          <meshStandardMaterial color={skin} />
        </mesh>
        <mesh position={[0, -0.49, 0]}>
          <sphereGeometry args={[0.085, 24, 24]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      </group>

      <group ref={arm} position={[0.25, 1.34, 0]}>
        <mesh position={[0, -0.24, 0]} rotation={[0, 0, 0.12]}>
          <capsuleGeometry args={[0.073, 0.42, 8, 20]} />
          <meshStandardMaterial color={skin} />
        </mesh>
        <mesh position={[0, -0.49, 0]}>
          <sphereGeometry args={[0.085, 24, 24]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      </group>

      {/* =================================
          LONG LEGS AND KNEE-HIGH BOOTS
      ================================= */}

      {[-1, 1].map((side) => (
        <group
          key={`leg-${side}`}
          ref={side === -1 ? leftLeg : rightLeg}
          position={[side * 0.12, 0.55, 0]}
        >
          <mesh position={[0, -0.30, 0]}>
            <capsuleGeometry args={[0.075, 0.52, 8, 20]} />
            <meshStandardMaterial color={skin} />
          </mesh>

          <mesh position={[0, -0.30, 0.015]}>
            <cylinderGeometry args={[0.105, 0.12, 0.42, 32]} />
            <meshStandardMaterial color={deepPink} roughness={0.3} />
          </mesh>

          <mesh position={[0, -0.09, 0.015]}>
            <torusGeometry args={[0.105, 0.018, 10, 32]} />
            <meshStandardMaterial color="#f8d7e7" />
          </mesh>

          <mesh position={[0, -0.64, -0.035]}>
            <boxGeometry args={[0.07, 0.13, 0.1]} />
            <meshStandardMaterial color="#a96791" />
          </mesh>

          <mesh position={[0, -0.64, 0.08]} scale={[0.13, 0.075, 0.22]}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color="#bd789f" roughness={0.28} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Barbie3D({ waving = false, paused = false, fov = 38 }) {
  const [clickedWave, setClickedWave] = useState(false);
  const wrapRef = useRef(null);
  const [onScreen, setOnScreen] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  );

  // Stop rendering while the doll is scrolled out of view, to save battery
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const update = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // 'demand' renders one still frame; 'never' stops entirely
  const frameloop = paused || !onScreen ? 'never' : reducedMotion ? 'demand' : 'always';
  const isWaving = waving || clickedWave;

  return (
    <div className="barbie3d-wrap" ref={wrapRef}>
      <Canvas
        frameloop={frameloop}
        camera={{ position: [0, 0.1, 8.5], fov }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.8} />

        <directionalLight
          position={[4, 6, 5]}
          intensity={2.3}
          color="#fff1f6"
        />

        <directionalLight
          position={[-4, 3, -2]}
          intensity={1}
          color="#e7d4ff"
        />

        <pointLight position={[-3, 2, 3]} intensity={0.8} color="#eac9ff" />

        <DollModel
          waving={isWaving}
          setWaving={(value) => {
            setClickedWave(value);
            if (value) {
              window.setTimeout(() => setClickedWave(false), 2200);
            }
          }}
        />

        <ContactShadows
          position={[0, -1.58, 0]}
          opacity={0.25}
          scale={4}
          blur={2.5}
          far={3}
        />

        {/* Soft sky/ground fill in place of the studio HDR, which was downloaded from a CDN */}
        <hemisphereLight args={['#fff6fa', '#e6d6ee', 1.1]} />
      </Canvas>
    </div>
  );
}
