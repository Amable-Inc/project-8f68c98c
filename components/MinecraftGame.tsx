'use client'

import { Canvas } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import { Suspense, useState } from 'react'
import World from './World'
import Player from './Player'
import { useStore } from '@/hooks/useStore'
import Menu from './Menu'

export default function MinecraftGame() {
  const [isLocked, setIsLocked] = useState(false)

  return (
    <div className="w-full h-screen relative">
      <Canvas camera={{ fov: 75, near: 0.1, far: 1000 }}>
        <color attach="background" args={['#87CEEB']} />
        <fog attach="fog" args={['#87CEEB', 0, 100]} />
        
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[50, 50, 25]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        
        <Suspense fallback={null}>
          <World />
          <Player />
          <PointerLockControls 
            onLock={() => setIsLocked(true)}
            onUnlock={() => setIsLocked(false)}
          />
        </Suspense>
      </Canvas>
      
      {!isLocked && <Menu />}
      <Crosshair />
      <Toolbar />
    </div>
  )
}

function Crosshair() {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
      <div className="w-4 h-4">
        <div className="absolute w-0.5 h-4 bg-white left-1/2 -translate-x-1/2" />
        <div className="absolute h-0.5 w-4 bg-white top-1/2 -translate-y-1/2" />
      </div>
    </div>
  )
}

function Toolbar() {
  const [activeBlock, setActiveBlock] = useStore((state) => [
    state.activeBlock,
    state.setActiveBlock
  ])
  
  const blocks = ['grass', 'dirt', 'stone', 'wood', 'glass']
  
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
      {blocks.map((block, i) => (
        <div
          key={block}
          className={`w-12 h-12 border-2 cursor-pointer transition-all ${
            activeBlock === block 
              ? 'border-white scale-110' 
              : 'border-gray-600 hover:border-gray-400'
          }`}
          style={{
            backgroundColor: getBlockColor(block)
          }}
          onClick={() => setActiveBlock(block)}
        >
          <div className="text-white text-xs text-center mt-1">{i + 1}</div>
        </div>
      ))}
    </div>
  )
}

function getBlockColor(block: string) {
  const colors: Record<string, string> = {
    grass: '#7cb342',
    dirt: '#8b4513',
    stone: '#808080',
    wood: '#a0522d',
    glass: 'rgba(173, 216, 230, 0.5)'
  }
  return colors[block] || '#fff'
}
