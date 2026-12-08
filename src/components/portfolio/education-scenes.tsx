
'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

type Vec3 = [number, number, number]

type SceneType = 'btech' | 'diploma' | 'matriculation'

const colors = {
  btech: '#fb923c',
  diploma: '#22d3ee',
  matriculation: '#a78bfa',
}

function Block({
  position,
  size,
  color,
  glow = false,
  rotation = [0, 0, 0],
}: {
  position: Vec3
  size: Vec3
  color: string
  glow?: boolean
  rotation?: Vec3
}) {
  return (
    <RoundedBox
      position={position}
      args={size}
      rotation={rotation}
      radius={0.015}
      smoothness={2}
    >
      <meshStandardMaterial
        color={color}
        metalness={0.3}
        roughness={0.4}
        emissive={glow ? color : '#000000'}
        emissiveIntensity={glow ? 1.5 : 0}
      />
    </RoundedBox>
  )
}

function Platform({ color }: { color: string }) {
  return (
    <group>
      <Block
        position={[0, -0.2, 0]}
        size={[5.6, 0.35, 4]}
        color="#171717"
      />

      {[-1.98, 1.98].map((z) => (
        <Block
          key={z}
          position={[0, -0.04, z]}
          size={[5.55, 0.035, 0.035]}
          color={color}
          glow
        />
      ))}

      {[-2.78, 2.78].map((x) => (
        <Block
          key={x}
          position={[x, -0.04, 0]}
          size={[0.035, 0.035, 3.95]}
          color={color}
          glow
        />
      ))}

      {Array.from({ length: 10 }, (_, i) => (
        <Block
          key={i}
          position={[-2.5 + i * 0.55, 0, 0]}
          size={[0.008, 0.008, 3.8]}
          color="#333333"
        />
      ))}
    </group>
  )
}

/* COMPUTER SCIENCE ENGINEERING */

function Processor({ animated }: { animated: boolean }) {
  const chip = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (chip.current && animated) {
      chip.current.rotation.y += delta * 0.6
    }
  })

  return (
    <group position={[1.7, 1.1, 0.3]}>
      <group ref={chip}>
        <Block
          position={[0, 0, 0]}
          size={[1.1, 0.18, 1.1]}
          color="#26352c"
        />

        <Block
          position={[0, 0.14, 0]}
          size={[0.72, 0.12, 0.72]}
          color="#fb923c"
          glow
        />

        <Block
          position={[0, 0.22, 0]}
          size={[0.48, 0.05, 0.48]}
          color="#202020"
        />

        {Array.from({ length: 8 }, (_, i) => (
          <group key={i}>
            {[-0.62, 0.62].map((x) => (
              <Block
                key={x}
                position={[x, 0, -0.44 + i * 0.125]}
                size={[0.18, 0.04, 0.055]}
                color="#d4af37"
              />
            ))}

            {[-0.62, 0.62].map((z) => (
              <Block
                key={z}
                position={[-0.44 + i * 0.125, 0, z]}
                size={[0.055, 0.04, 0.18]}
                color="#d4af37"
              />
            ))}
          </group>
        ))}
      </group>
    </group>
  )
}

function ComputerScience({
  animated,
}: {
  animated: boolean
}) {
  return (
    <group>
      <Platform color="#fb923c" />

      {/* Computer desk */}

      <Block
        position={[-0.8, 0.75, 0]}
        size={[3.1, 0.15, 2.1]}
        color="#4b3425"
      />

      {[-2.1, 0.5].map((x) =>
        [-0.8, 0.8].map((z) => (
          <Block
            key={`${x}-${z}`}
            position={[x, 0.35, z]}
            size={[0.12, 0.7, 0.12]}
            color="#353535"
          />
        ))
      )}

      {/* Programming monitor */}

      <group position={[-0.9, 1.85, -0.5]}>
        <Block
          position={[0, 0, 0]}
          size={[2.45, 1.45, 0.15]}
          color="#222222"
        />

        <Block
          position={[0, 0, 0.09]}
          size={[2.3, 1.3, 0.025]}
          color="#07131e"
        />

        <Block
          position={[0, 0.56, 0.12]}
          size={[2.25, 0.1, 0.015]}
          color="#374151"
        />

        {Array.from({ length: 10 }, (_, i) => (
          <Block
            key={i}
            position={[
              -0.4 + (i % 3) * 0.13,
              0.4 - i * 0.095,
              0.12,
            ]}
            size={[
              0.65 + (i % 4) * 0.19,
              0.025,
              0.012,
            ]}
            color={
              ['#fb923c', '#22d3ee', '#34d399', '#a78bfa'][i % 4]
            }
            glow
          />
        ))}

        <Block
          position={[0, -0.87, 0]}
          size={[0.15, 0.38, 0.15]}
          color="#333333"
        />
      </group>

      {/* Keyboard */}

      <Block
        position={[-0.9, 0.87, 0.6]}
        size={[1.85, 0.08, 0.6]}
        color="#171717"
      />

      {Array.from({ length: 36 }, (_, i) => (
        <Block
          key={i}
          position={[
            -1.7 + (i % 12) * 0.145,
            0.93,
            0.4 + Math.floor(i / 12) * 0.15,
          ]}
          size={[0.11, 0.035, 0.11]}
          color={i % 7 === 0 ? '#fb923c' : '#52525b'}
        />
      ))}

      {/* Server rack */}

      <Block
        position={[1.8, 1.05, -1]}
        size={[1.05, 2.1, 0.9]}
        color="#202020"
      />

      {Array.from({ length: 6 }, (_, i) => (
        <group key={i}>
          <Block
            position={[1.8, 0.3 + i * 0.29, -0.53]}
            size={[0.87, 0.23, 0.04]}
            color="#333333"
          />

          <Block
            position={[2.08, 0.3 + i * 0.29, -0.5]}
            size={[0.08, 0.04, 0.02]}
            color="#34d399"
            glow
          />
        </group>
      ))}

      <Processor animated={animated} />
    </group>
  )
}

/* ELECTRICAL ENGINEERING */

function CopperCoil({
  position,
}: {
  position: Vec3
}) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.24, 0.24, 1.25, 24]} />
        <meshStandardMaterial
          color="#454545"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {Array.from({ length: 12 }, (_, i) => (
        <mesh
          key={i}
          position={[0, -0.55 + i * 0.1, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.29, 0.045, 8, 24]} />
          <meshStandardMaterial
            color="#d97732"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      ))}
    </group>
  )
}

function Motor({ animated }: { animated: boolean }) {
  const rotor = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (rotor.current && animated) {
      rotor.current.rotation.z += delta * 3
    }
  })

  return (
    <group position={[1.55, 0.65, 0.65]}>
      <Block
        position={[0, -0.5, 0]}
        size={[1.45, 0.18, 1.2]}
        color="#343434"
      />

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.53, 0.53, 1.1, 32]} />
        <meshStandardMaterial
          color="#164e63"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {Array.from({ length: 8 }, (_, i) => (
        <mesh
          key={i}
          position={[0, 0, -0.48 + i * 0.13]}
        >
          <torusGeometry args={[0.55, 0.035, 8, 32]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
      ))}

      <group position={[0, 0, 0.62]} ref={rotor}>
        <mesh>
          <torusGeometry args={[0.38, 0.04, 12, 32]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1.5}
          />
        </mesh>

        {Array.from({ length: 6 }, (_, i) => (
          <group
            key={i}
            rotation={[0, 0, i * Math.PI / 3]}
          >
            <Block
              position={[0, 0.18, 0]}
              size={[0.1, 0.3, 0.06]}
              color="#94a3b8"
            />
          </group>
        ))}

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.5, 16]} />
          <meshStandardMaterial
            color="#a1a1aa"
            metalness={0.9}
          />
        </mesh>
      </group>
    </group>
  )
}

function EnergySignal({
  animated,
}: {
  animated: boolean
}) {
  const signal = useRef<THREE.Mesh>(null)
  const time = useRef(0)

  useFrame((_, delta) => {
    if (!signal.current || !animated) return

    time.current += delta

    signal.current.position.x =
      -2.3 + (time.current % 3) * 1.53
  })

  return (
    <mesh ref={signal} position={[-2.3, 0.1, 1.65]}>
      <sphereGeometry args={[0.065, 12, 12]} />
      <meshStandardMaterial
        color="#67e8f9"
        emissive="#22d3ee"
        emissiveIntensity={3}
      />
    </mesh>
  )
}

function ElectricalEngineering({
  animated,
}: {
  animated: boolean
}) {
  return (
    <group>
      <Platform color="#22d3ee" />

      {/* Transformer core */}

      <group position={[-1.3, 0.85, -0.2]}>
        <Block
          position={[0, -0.72, 0]}
          size={[2.1, 0.2, 1.3]}
          color="#52525b"
        />

        <Block
          position={[0, 0.72, 0]}
          size={[2.1, 0.2, 1.3]}
          color="#52525b"
        />

        {[-0.7, 0, 0.7].map((x) => (
          <CopperCoil
            key={x}
            position={[x, 0, 0]}
          />
        ))}

        {[-0.75, 0, 0.75].map((x) => (
          <group key={x} position={[x, 1.05, 0]}>
            {Array.from({ length: 4 }, (_, i) => (
              <mesh
                key={i}
                position={[0, i * 0.1, 0]}
              >
                <cylinderGeometry args={[0.13, 0.13, 0.06, 16]} />
                <meshStandardMaterial color="#e2e8f0" />
              </mesh>
            ))}

            <mesh position={[0, 0.42, 0]}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial
                color="#d4af37"
                metalness={0.8}
              />
            </mesh>
          </group>
        ))}
      </group>

      <Motor animated={animated} />

      {/* Electrical control panel */}

      <Block
        position={[1.5, 1.1, -1.25]}
        size={[1.45, 2.2, 0.5]}
        color="#334155"
      />

      <Block
        position={[1.5, 1.65, -0.98]}
        size={[1.1, 0.55, 0.025]}
        color="#071a21"
      />

      {Array.from({ length: 5 }, (_, i) => (
        <Block
          key={i}
          position={[
            1.1 + i * 0.2,
            1.5 + i * 0.055,
            -0.96,
          ]}
          size={[0.12, 0.18 + i * 0.07, 0.02]}
          color="#22d3ee"
          glow
        />
      ))}

      {['#ef4444', '#facc15', '#22c55e'].map(
        (color, i) => (
          <mesh
            key={color}
            position={[1.15 + i * 0.35, 0.95, -0.95]}
          >
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={1}
            />
          </mesh>
        )
      )}

      {/* Illuminated electrical pathways */}

      <Block
        position={[0, 0.04, 1.65]}
        size={[4.7, 0.025, 0.035]}
        color="#22d3ee"
        glow
      />

      {[-2.3, 0, 2.3].map((x) => (
        <Block
          key={x}
          position={[x, 0.04, 0.3]}
          size={[0.035, 0.025, 2.7]}
          color="#22d3ee"
          glow
        />
      ))}

      <EnergySignal animated={animated} />
    </group>
  )
}

/* MATRICULATION / SCHOOL */

function SchoolBuilding() {
  return (
    <group position={[0, 0, -0.5]}>
      {/* Main school building */}

      <Block
        position={[0, 0.95, 0]}
        size={[4.2, 1.9, 1.7]}
        color="#d4c5ad"
      />

      {/* Roof */}

      <Block
        position={[0, 2.02, 0]}
        size={[4.5, 0.22, 1.95]}
        color="#59416e"
      />

      {/* Central entrance */}

      <Block
        position={[0, 0.65, 0.88]}
        size={[0.75, 1.3, 0.06]}
        color="#49362c"
      />

      <Block
        position={[0, 1.5, 0.98]}
        size={[1.3, 0.12, 0.5]}
        color="#a78bfa"
      />

      {/* School windows */}

      {[-1.55, -0.85, 0.85, 1.55].map((x) =>
        [0.65, 1.4].map((y) => (
          <group key={`${x}-${y}`} position={[x, y, 0.88]}>
            <Block
              position={[0, 0, 0]}
              size={[0.45, 0.52, 0.045]}
              color="#312e81"
            />

            <Block
              position={[0, 0, 0.03]}
              size={[0.36, 0.43, 0.015]}
              color="#c4b5fd"
              glow
            />

            <Block
              position={[0, 0, 0.045]}
              size={[0.025, 0.43, 0.02]}
              color="#59416e"
            />

            <Block
              position={[0, 0, 0.045]}
              size={[0.36, 0.025, 0.02]}
              color="#59416e"
            />
          </group>
        ))
      )}

      {/* Entrance stairs */}

      {Array.from({ length: 3 }, (_, i) => (
        <Block
          key={i}
          position={[0, 0.05 + i * 0.08, 1.35 - i * 0.12]}
          size={[1.25, 0.1, 0.65 - i * 0.12]}
          color="#777777"
        />
      ))}

      {/* School clock */}

      <mesh position={[0, 1.77, 0.89]}>
        <cylinderGeometry args={[0.2, 0.2, 0.06, 32]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>

      <Block
        position={[0, 1.77, 0.94]}
        size={[0.025, 0.13, 0.015]}
        color="#333333"
      />

      <Block
        position={[0.05, 1.77, 0.94]}
        size={[0.12, 0.025, 0.015]}
        color="#333333"
      />

      {/* Flagpole */}

      <Block
        position={[0, 2.65, 0]}
        size={[0.035, 1.15, 0.035]}
        color="#b0b0b0"
      />

      <Block
        position={[0.3, 3.05, 0]}
        size={[0.6, 0.32, 0.025]}
        color="#a78bfa"
      />
    </group>
  )
}

function Books() {
  return (
    <group position={[-1.6, 0.1, 1.25]}>
      {['#7c3aed', '#2563eb', '#d97706'].map(
        (color, i) => (
          <group
            key={color}
            position={[0, i * 0.17, 0]}
            rotation={[0, i * 0.1, 0]}
          >
            <Block
              position={[0, 0, 0]}
              size={[1.1, 0.15, 0.7]}
              color={color}
            />

            <Block
              position={[0.03, 0, 0.02]}
              size={[0.98, 0.1, 0.66]}
              color="#eee7d9"
            />
          </group>
        )
      )}

      {/* Pencil */}

      <Block
        position={[0, 0.55, 0]}
        size={[1.05, 0.07, 0.07]}
        rotation={[0, 0.3, 0]}
        color="#facc15"
      />
    </group>
  )
}

function Tree({ position }: { position: Vec3 }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.06, 0.09, 0.6, 12]} />
        <meshStandardMaterial color="#69462d" />
      </mesh>

      <mesh position={[0, 0.8, 0]}>
        <icosahedronGeometry args={[0.4, 1]} />
        <meshStandardMaterial color="#166534" />
      </mesh>

      <mesh position={[0, 1.05, 0]}>
        <icosahedronGeometry args={[0.28, 1]} />
        <meshStandardMaterial color="#22c55e" />
      </mesh>
    </group>
  )
}

function SchoolScene() {
  return (
    <group>
      <Platform color="#a78bfa" />

      <SchoolBuilding />

      <Books />

      <Tree position={[2.3, 0, 1.1]} />
      <Tree position={[-2.35, 0, -1.2]} />

      <Block
        position={[0.5, 0.025, 1.4]}
        size={[1.4, 0.025, 1]}
        color="#777777"
      />
    </group>
  )
}

/* SHARED INTERACTIVE SCENE */

function Scene({
  type,
  animated,
}: {
  type: SceneType
  animated: boolean
}) {
  const group = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!group.current || !animated) return

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      state.pointer.x * 0.45,
      3,
      delta
    )

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      state.pointer.y * 0.08,
      3,
      delta
    )
  })

  return (
    <group ref={group}>
      {type === 'btech' && (
        <ComputerScience animated={animated} />
      )}

      {type === 'diploma' && (
        <ElectricalEngineering animated={animated} />
      )}

      {type === 'matriculation' && <SchoolScene />}
    </group>
  )
}

/* EXPORTED EDUCATION COMPONENT */

export default function EducationScene({
  type,
}: {
  type: SceneType
}) {
  const container = useRef<HTMLDivElement>(null)

  const [visible, setVisible] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const color = colors[type]

  useEffect(() => {
    const element = container.current

    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)

        if (entry.isIntersecting) {
          setLoaded(true)
        }
      },
      { rootMargin: '100px' }
    )

    observer.observe(element)

    const media = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const updateMotion = () => {
      setReducedMotion(media.matches)
    }

    updateMotion()

    media.addEventListener('change', updateMotion)

    return () => {
      observer.disconnect()
      media.removeEventListener('change', updateMotion)
    }
  }, [])

  const animated = visible && !reducedMotion

  return (
    <div
      ref={container}
      className="relative h-[240px] w-full overflow-hidden rounded-2xl sm:h-[290px]"
      style={{
        background:
          `radial-gradient(ellipse at center, ${color}10, transparent 75%)`,
      }}
    >
      {loaded && (
        <Canvas
          camera={{
            position: [7.5, 5.3, 9],
            fov: 37,
          }}
          dpr={[1, 1.25]}
          frameloop={
            !visible
              ? 'never'
              : reducedMotion
                ? 'demand'
                : 'always'
          }
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'low-power',
          }}
          fallback={
            <div className="flex h-full items-center justify-center text-xs text-zinc-500">
              3D visualization requires WebGL.
            </div>
          }
        >
          <ambientLight intensity={1.1} />

          <hemisphereLight
            args={['#ffffff', '#202020', 1.2]}
          />

          <directionalLight
            position={[4, 7, 5]}
            intensity={2.8}
            color="#fff4e5"
          />

          <pointLight
            position={[-3, 3, 2]}
            color={color}
            intensity={14}
          />

          <pointLight
            position={[3, 2, -3]}
            color={color}
            intensity={8}
          />

          <Scene
            type={type}
            animated={animated}
          />
        </Canvas>
      )}

      <div className="pointer-events-none absolute bottom-3 left-0 right-0 text-center">
        <span
          className="font-mono text-[9px] tracking-[0.2em]"
          style={{ color }}
        >
          INTERACTIVE 3D ENVIRONMENT
        </span>
      </div>
    </div>
  )
}
