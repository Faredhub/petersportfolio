import React, { useEffect, useRef } from 'react'

const FallingStarCursor = () => {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        let animationId
        let mouseX = -200
        let mouseY = -200

        // Store trail positions for the light line
        const trail = []
        const TRAIL_LENGTH = 35

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resize()
        window.addEventListener('resize', resize)

        const onMouseMove = (e) => {
            mouseX = e.clientX
            mouseY = e.clientY
        }
        window.addEventListener('mousemove', onMouseMove)

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            // Push new position to trail head
            trail.unshift({ x: mouseX, y: mouseY })
            if (trail.length > TRAIL_LENGTH) trail.pop()

            // --- Draw the clean light line trail only ---
            if (trail.length > 2) {
                for (let i = 0; i < trail.length - 1; i++) {
                    const progress = i / (trail.length - 1) // 0 = head, 1 = tail
                    const alpha = Math.pow(1 - progress, 2.5)
                    const width = Math.max(0.2, (1 - progress) * 3.5)

                    // Bright red core line
                    ctx.beginPath()
                    ctx.moveTo(trail[i].x, trail[i].y)
                    ctx.lineTo(trail[i + 1].x, trail[i + 1].y)
                    ctx.strokeStyle = `rgba(255, 100, 80, ${alpha * 0.95})`
                    ctx.lineWidth = width
                    ctx.lineCap = 'round'
                    ctx.stroke()

                    // Soft red glow around the line
                    ctx.beginPath()
                    ctx.moveTo(trail[i].x, trail[i].y)
                    ctx.lineTo(trail[i + 1].x, trail[i + 1].y)
                    ctx.strokeStyle = `rgba(255, 50, 30, ${alpha * 0.3})`
                    ctx.lineWidth = width * 3
                    ctx.lineCap = 'round'
                    ctx.stroke()
                }
            }

            animationId = requestAnimationFrame(animate)
        }

        animate()

        return () => {
            cancelAnimationFrame(animationId)
            window.removeEventListener('resize', resize)
            window.removeEventListener('mousemove', onMouseMove)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                pointerEvents: 'none',
                zIndex: 99999,
            }}
        />
    )
}

export default FallingStarCursor
