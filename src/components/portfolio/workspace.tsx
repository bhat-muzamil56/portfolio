'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import {
  RoundedBox,
  Float,
  Sparkles,
  ContactShadows,
  Text,
} from '@react-three/drei'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

type Vec3 = [number, number, number]

type BlockProps = {
  position: Vec3
  size: Vec3
  color: string
  glow?: boolean
  rotation?: Vec3
}

function Block({
  position,
  size,
  color,
  glow = false,
  rotation = [0, 0, 0],
}: BlockProps) {
  return (
    <RoundedBox
      position={position}
      args={size}
      rotation={rotation}
      radius={0.015}
      smoothness={3}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color={color}
        metalness={0.35}
        roughness={0.45}
        emissive={glow ? color : '#000000'}
        emissiveIntensity={glow ? 1.2 : 0}
      />
    </RoundedBox>
  )
}

function Monitor({
  position,
  angle = 0,
  secondary = false,
}: {
  position: Vec3
  angle?: number
  secondary?: boolean
}) {
  return (
    <group position={position} rotation={[0, angle, 0]}>
      <Block
        position={[0, 0, 0]}
        size={[2.35, 1.45, 0.12]}
        color="#202020"
      />

      <Block
        position={[0, 0, 0.075]}
        size={[2.22, 1.31, 0.025]}
        color="#08111d"
      />

      <Block
        position={[0, 0.58, 0.1]}
        size={[2.2, 0.12, 0.015]}
        color="#263241"
      />

      <Text
        position={[-1, 0.57, 0.12]}
        fontSize={0.075}
        color="#ffffff"
        anchorX="left"
      >
        {secondary ? 'SYSTEM TERMINAL' : 'muzamil.dev — VS Code'}
      </Text>

      <Block
        position={[-0.88, -0.05, 0.1]}
        size={[0.35, 1.08, 0.015]}
        color="#182331"
      />

      {Array.from({ length: 12 }, (_, i) => (
        <Block
          key={i}
          position={[
            -0.25 + (i % 3) * 0.1,
            0.42 - i * 0.08,
            0.12,
          ]}
          size={[
            0.45 + (i % 4) * 0.18,
            0.025,
            0.012,
          ]}
          color={
            secondary
              ? '#34d399'
              : ['#fb923c', '#60a5fa', '#c084fc', '#34d399'][i % 4]
          }
          glow
        />
      ))}

      <Block
        position={[0, -0.94, -0.04]}
        size={[0.15, 0.48, 0.16]}
        color="#303030"
      />

      <Block
        position={[0, -1.19, 0]}
        size={[0.85, 0.07, 0.55]}
        color="#252525"
      />
    </group>
  )
}

function RGBFan({ position }: { position: Vec3 }) {
  const fan = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (fan.current) {
      fan.current.rotation.z += delta * 5
    }
  })

  return (
    <group position={position}>
      <mesh>
        <torusGeometry args={[0.22, 0.025, 12, 48]} />
        <meshStandardMaterial
          color="#ff7518"
          emissive="#ff6500"
          emissiveIntensity={2.5}
        />
      </mesh>

      <group ref={fan}>
        {Array.from({ length: 7 }, (_, i) => (
          <group
            key={i}
            rotation={[0, 0, (i * Math.PI * 2) / 7]}
          >
            <Block
              position={[0, 0.11, 0]}
              size={[0.07, 0.16, 0.025]}
              color="#555555"
              rotation={[0, 0, 0.35]}
            />
          </group>
        ))}
      </group>

      <mesh position={[0, 0, 0.035]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial color="#222222" />
      </mesh>
    </group>
  )
}

function ComputerTower() {
  return (
    <group position={[2.1, 1.35, -0.5]}>
      <Block
        position={[0, 0, 0]}
        size={[0.85, 1.55, 1]}
        color="#161616"
      />

      <Block
        position={[0, 0, 0.51]}
        size={[0.72, 1.43, 0.025]}
        color="#080808"
      />

      {[0.45, 0, -0.45].map((y) => (
        <RGBFan key={y} position={[0, y, 0.55]} />
      ))}

      <Block
        position={[0.43, 0, 0]}
        size={[0.025, 1.4, 0.85]}
        color="#252c35"
      />

      <Block
        position={[0.45, 0.3, 0]}
        size={[0.015, 0.035, 0.65]}
        color="#ff6500"
        glow
      />

      <Block
        position={[0, 0.79, 0.3]}
        size={[0.12, 0.02, 0.06]}
        color="#22c55e"
        glow
      />
    </group>
  )
}

function Keyboard() {
  return (
    <group position={[-0.55, 0.64, 0.72]}>
      <Block
        position={[0, 0, 0]}
        size={[1.95, 0.09, 0.65]}
        color="#171717"
      />

      <Block
        position={[0, -0.02, 0.32]}
        size={[1.9, 0.025, 0.015]}
        color="#ff6500"
        glow
      />

      {Array.from({ length: 65 }, (_, i) => (
        <Block
          key={i}
          position={[
            -0.86 + (i % 13) * 0.143,
            0.065,
            -0.25 + Math.floor(i / 13) * 0.125,
          ]}
          size={[0.115, 0.045, 0.1]}
          color={i % 9 === 0 ? '#fb923c' : '#3f3f46'}
        />
      ))}
    </group>
  )
}

function Headphones() {
  return (
    <group position={[-2.35, 1.08, 0.25]}>
      <mesh position={[0, 0.2, 0]}>
        <torusGeometry
          args={[0.32, 0.045, 12, 40, Math.PI]}
        />
        <meshStandardMaterial color="#333333" />
      </mesh>

      {[-0.31, 0.31].map((x) => (
        <group key={x} position={[x, 0.04, 0]}>
          <Block
            position={[0, 0, 0]}
            size={[0.16, 0.35, 0.28]}
            color="#151515"
          />
          <Block
            position={[0, 0, 0.15]}
            size={[0.1, 0.22, 0.015]}
            color="#ff6500"
            glow
          />
        </group>
      ))}

      <Block
        position={[0, -0.25, 0]}
        size={[0.08, 0.65, 0.08]}
        color="#444444"
      />

      <Block
        position={[0, -0.43, 0]}
        size={[0.5, 0.05, 0.4]}
        color="#222222"
      />
    </group>
  )
}

function DeskLamp() {
  return (
    <group position={[-2.45, 0.65, -0.75]}>
      <mesh>
        <cylinderGeometry args={[0.25, 0.3, 0.07, 32]} />
        <meshStandardMaterial color="#252525" />
      </mesh>

      <Block
        position={[0, 0.55, 0]}
        size={[0.065, 1.1, 0.065]}
        color="#444444"
      />

      <Block
        position={[0.23, 1.1, 0]}
        size={[0.52, 0.065, 0.065]}
        color="#444444"
      />

      <mesh
        position={[0.48, 1.04, 0]}
        rotation={[0, 0, 0.25]}
      >
        <coneGeometry args={[0.25, 0.3, 32]} />
        <meshStandardMaterial color="#252525" />
      </mesh>

      <mesh position={[0.48, 0.9, 0]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial
          color="#fff2ce"
          emissive="#ffb347"
          emissiveIntensity={2}
        />
      </mesh>

      <pointLight
        position={[0.48, 0.85, 0]}
        intensity={2}
        color="#ffb347"
        distance={3}
      />
    </group>
  )
}

function CoffeeMug() {
  return (
    <group position={[1.85, 0.8, 0.8]}>
      <mesh>
        <cylinderGeometry args={[0.15, 0.13, 0.3, 32]} />
        <meshStandardMaterial color="#dedede" />
      </mesh>

      <mesh position={[0, 0.151, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.125, 32]} />
        <meshStandardMaterial color="#392014" />
      </mesh>

      <mesh position={[0.17, 0, 0]}>
        <torusGeometry args={[0.095, 0.025, 12, 24]} />
        <meshStandardMaterial color="#dedede" />
      </mesh>
    </group>
  )
}

function Workspace() {
  const group = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!group.current) return

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      -0.12 + state.pointer.x * 0.4,
      3,
      delta
    )

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      state.pointer.y * 0.08,
      3,
      delta
    )

    group.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.65) * 0.035
  })

  return (
    <group ref={group}>
      {/* Dark premium platform */}
      <Block
        position={[0, -0.85, 0]}
        size={[6.5, 0.32, 3.9]}
        color="#141414"
      />

      {/* Thin orange illuminated edges */}
      {[-1.95, 1.95].map((z) => (
        <Block
          key={z}
          position={[0, -0.73, z]}
          size={[6.48, 0.035, 0.025]}
          color="#ff6500"
          glow
        />
      ))}

      {[-3.25, 3.25].map((x) => (
        <Block
          key={x}
          position={[x, -0.73, 0]}
          size={[0.025, 0.035, 3.88]}
          color="#ff6500"
          glow
        />
      ))}

      {/* Wooden desktop */}
      <Block
        position={[0, 0.5, 0]}
        size={[5.9, 0.18, 2.65]}
        color="#59402c"
      />

      {/* Subtle wood detailing */}
      {Array.from({ length: 12 }, (_, i) => (
        <Block
          key={i}
          position={[0, 0.592, -1.2 + i * 0.21]}
          size={[5.75, 0.003, 0.008]}
          color="#705039"
        />
      ))}

      {/* Metal desk legs */}
      {[-2.6, 2.6].map((x) =>
        [-1.05, 1.05].map((z) => (
          <Block
            key={`${x}-${z}`}
            position={[x, -0.1, z]}
            size={[0.15, 1.2, 0.15]}
            color="#333333"
          />
        ))
      )}

      {/* Dual monitor setup */}
      <Monitor
        position={[-1.25, 1.82, -0.75]}
        angle={0.14}
      />

      <Monitor
        position={[1.03, 1.82, -0.82]}
        angle={-0.2}
        secondary
      />

      <ComputerTower />

      {/* Desk mat */}
      <Block
        position={[-0.15, 0.603, 0.65]}
        size={[3.5, 0.025, 1.05]}
        color="#181818"
      />

      <Keyboard />

      {/* Mouse */}
      <RoundedBox
        position={[0.95, 0.69, 0.72]}
        args={[0.29, 0.13, 0.45]}
        radius={0.06}
        smoothness={5}
      >
        <meshStandardMaterial
          color="#252525"
          roughness={0.35}
        />
      </RoundedBox>

      <Block
        position={[0.95, 0.76, 0.65]}
        size={[0.035, 0.015, 0.1]}
        color="#ff6500"
        glow
      />

      <Headphones />
      <DeskLamp />
      <CoffeeMug />

      {/* Floating programming symbols */}
      <Float speed={1.5} floatIntensity={0.6}>
        <Text
          position={[-2.7, 3.1, 0]}
          fontSize={0.35}
          color="#fb923c"
        >
          {'</>'}
        </Text>
      </Float>

      <Float speed={1.8} floatIntensity={0.7}>
        <Text
          position={[2.7, 3.05, 0]}
          fontSize={0.35}
          color="#22d3ee"
        >
          {'{ }'}
        </Text>
      </Float>

      <Float speed={1.2} floatIntensity={0.4}>
        <Text
          position={[0, 3.3, -0.5]}
          fontSize={0.18}
          color="#ff914d"
        >
          {'BUILD. LEARN. INNOVATE.'}
        </Text>
      </Float>

      <Sparkles
        count={45}
        scale={[8, 5, 5]}
        size={1.5}
        speed={0.25}
        color="#ff8833"
      />
    </group>
  )
}

export default function WorkspaceScene() {
  return (
    <div className="relative h-full w-full">
      <Canvas
        shadows
        camera={{
          position: [7.5, 4.8, 10],
          fov: 40,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
        }}
        fallback={
          <div className="flex h-full items-center justify-center text-orange-400">
            3D workspace requires WebGL
          </div>
        }
      >
        <ambientLight intensity={0.8} />

        <hemisphereLight
          args={['#ffffff', '#302015', 1.2]}
        />

        <directionalLight
          position={[3, 7, 5]}
          intensity={2.8}
          color="#fff1df"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        <pointLight
          position={[-4, 3, 3]}
          intensity={18}
          color="#ff6500"
        />

        <pointLight
          position={[4, 3, -3]}
          intensity={12}
          color="#3b82f6"
        />

        <Suspense fallback={null}>
          <Workspace />

          <ContactShadows
            position={[0, -1.04, 0]}
            opacity={0.65}
            scale={12}
            blur={2.5}
            far={4}
            resolution={256}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}