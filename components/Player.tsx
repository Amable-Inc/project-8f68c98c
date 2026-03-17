'use client'

import { useThree, useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { Vector3 } from 'three'

export default function Player() {
  const { camera } = useThree()
  const velocity = useRef(new Vector3(0, 0, 0))
  const direction = useRef(new Vector3())
  const keys = useRef<Record<string, boolean>>({})
  const canJump = useRef(true)

  useEffect(() => {
    camera.position.set(0, 10, 10)

    const handleKeyDown = (e: KeyboardEvent) => {
      keys.current[e.code] = true
      if (e.code === 'Space' && canJump.current) {
        velocity.current.y = 7
        canJump.current = false
      }
      // Number keys for block selection
      if (e.code >= 'Digit1' && e.code <= 'Digit5') {
        const index = parseInt(e.code.charAt(5)) - 1
        const blockTypes = ['grass', 'dirt', 'stone', 'wood', 'glass']
        // This would need to be connected to the store
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      keys.current[e.code] = false
    }

    // Disable right-click menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('contextmenu', handleContextMenu)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('contextmenu', handleContextMenu)
    }
  }, [camera])

  useFrame((state, delta) => {
    // Movement
    direction.current.set(0, 0, 0)

    if (keys.current['KeyW']) direction.current.z -= 1
    if (keys.current['KeyS']) direction.current.z += 1
    if (keys.current['KeyA']) direction.current.x -= 1
    if (keys.current['KeyD']) direction.current.x += 1

    // Normalize diagonal movement
    if (direction.current.length() > 0) {
      direction.current.normalize()
    }

    // Apply rotation to movement direction
    const forward = new Vector3()
    camera.getWorldDirection(forward)
    forward.y = 0
    forward.normalize()

    const right = new Vector3()
    right.crossVectors(forward, new Vector3(0, 1, 0))

    const moveDirection = new Vector3()
    moveDirection.addScaledVector(forward, -direction.current.z)
    moveDirection.addScaledVector(right, direction.current.x)

    // Apply movement
    const speed = 8
    camera.position.x += moveDirection.x * speed * delta
    camera.position.z += moveDirection.z * speed * delta

    // Gravity
    velocity.current.y -= 25 * delta
    camera.position.y += velocity.current.y * delta

    // Ground collision (simple)
    if (camera.position.y <= 2) {
      camera.position.y = 2
      velocity.current.y = 0
      canJump.current = true
    }

    // Prevent going too low
    if (camera.position.y < -10) {
      camera.position.set(0, 10, 10)
      velocity.current.set(0, 0, 0)
    }
  })

  return null
}
