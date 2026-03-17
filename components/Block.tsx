'use client'

import { useRef, useState } from 'react'
import { Mesh, Vector3 } from 'three'
import { useStore } from '@/hooks/useStore'

interface BlockProps {
  position: [number, number, number]
  type: string
  onRemove: () => void
}

export default function Block({ position, type, onRemove }: BlockProps) {
  const meshRef = useRef<Mesh>(null!)
  const [hovered, setHovered] = useState(false)
  const addBlock = useStore((state) => state.addBlock)
  const activeBlock = useStore((state) => state.activeBlock)

  const handlePointerDown = (e: any) => {
    e.stopPropagation()
    
    if (e.button === 0) {
      // Left click - remove block
      onRemove()
    } else if (e.button === 2) {
      // Right click - add block
      const face = Math.floor(e.faceIndex / 2)
      const directions = [
        [1, 0, 0],   // right
        [-1, 0, 0],  // left
        [0, 1, 0],   // top
        [0, -1, 0],  // bottom
        [0, 0, 1],   // front
        [0, 0, -1]   // back
      ]
      const [dx, dy, dz] = directions[face]
      addBlock(position[0] + dx, position[1] + dy, position[2] + dz, activeBlock)
    }
  }

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerDown={handlePointerDown}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial 
        color={getBlockColor(type)}
        opacity={type === 'glass' ? 0.7 : 1}
        transparent={type === 'glass'}
        wireframe={hovered}
      />
    </mesh>
  )
}

function getBlockColor(type: string): string {
  const colors: Record<string, string> = {
    grass: '#7cb342',
    dirt: '#8b4513',
    stone: '#808080',
    wood: '#a0522d',
    glass: '#add8e6'
  }
  return colors[type] || '#ffffff'
}
