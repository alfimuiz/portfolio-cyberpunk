"use client"

import * as React from "react"
import * as THREE from "three"
import { THEME } from "@/lib/theme"

function hexToVec3(hex: string): THREE.Vector3 {
  const c = new THREE.Color(hex)
  return new THREE.Vector3(c.r, c.g, c.b)
}

/**
 * Adapted from 21st.dev/@dhileepkumargm/cybernetic-grid-shader:
 * - Scoped to the hero container (absolute inset-0, not fixed 100vw/100vh)
 * - Recolored strictly to THEME tokens (background, primary cyan, accent red)
 * - Falls back to `.grid-layer` + `.haze-layer` CSS when WebGL is unavailable
 *   or when `prefers-reduced-motion: reduce` is active.
 */
export function CyberneticGridShader({ className = "" }: { className?: string }) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [webglFailed, setWebglFailed] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  React.useEffect(() => {
    if (reduced) return

    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      queueMicrotask(() => setWebglFailed(true))
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.domElement.style.display = "block"
    renderer.domElement.style.width = "100%"
    renderer.domElement.style.height = "100%"
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const clock = new THREE.Clock()

    const vertexShader = `
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `

    const fragmentShader = `
      precision highp float;
      uniform vec2 iResolution;
      uniform float iTime;
      uniform vec2 iMouse;
      uniform vec3 uBg;
      uniform vec3 uPrimary;
      uniform vec3 uAccent;
      uniform vec3 uCore;

      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
      }

      void main() {
        vec2 uv = (gl_FragCoord.xy - 0.5 * iResolution.xy) / max(iResolution.y, 1.0);
        vec2 mouse = (iMouse - 0.5 * iResolution.xy) / max(iResolution.y, 1.0);

        float t = iTime * 0.2;
        float mouseDist = length(uv - mouse);

        float warp = sin(mouseDist * 18.0 - t * 3.5) * 0.06;
        warp *= smoothstep(0.42, 0.0, mouseDist);
        uv += warp;

        vec2 gridUv = abs(fract(uv * 9.0) - 0.5);
        float line = pow(1.0 - min(gridUv.x, gridUv.y), 48.0);

        vec3 color = uBg + uPrimary * line * (0.28 + sin(t * 2.0) * 0.1);

        float energy = sin(uv.x * 18.0 + t * 4.5) * sin(uv.y * 18.0 + t * 2.8);
        energy = smoothstep(0.84, 1.0, energy);
        color += uAccent * energy * line * 0.55;

        float glow = smoothstep(0.14, 0.0, mouseDist);
        color += uCore * glow * 0.14;
        color += random(uv + t * 0.1) * 0.025;

        gl_FragColor = vec4(color, 1.0);
      }
    `

    const uniforms = {
      iTime: { value: 0 },
      iResolution: { value: new THREE.Vector2(1, 1) },
      iMouse: { value: new THREE.Vector2(0, 0) },
      uBg: { value: hexToVec3(THEME.background) },
      uPrimary: { value: hexToVec3(THEME.primary) },
      uAccent: { value: hexToVec3(THEME.accent) },
      uCore: { value: hexToVec3(THEME.foreground) },
    }

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
    })

    const geometry = new THREE.PlaneGeometry(2, 2)
    const mesh = new THREE.Mesh(geometry, material)
    scene.add(mesh)

    const onResize = () => {
      const width = Math.max(container.clientWidth, 1)
      const height = Math.max(container.clientHeight, 1)
      renderer.setSize(width, height, false)
      uniforms.iResolution.value.set(width, height)
      uniforms.iMouse.value.set(width * 0.5, height * 0.5)
    }

    const ro = new ResizeObserver(onResize)
    ro.observe(container)
    onResize()

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      uniforms.iMouse.value.set(
        e.clientX - rect.left,
        rect.height - (e.clientY - rect.top)
      )
    }
    window.addEventListener("mousemove", onMouseMove, { passive: true })

    renderer.setAnimationLoop(() => {
      uniforms.iTime.value = clock.getElapsedTime()
      renderer.render(scene, camera)
    })

    return () => {
      ro.disconnect()
      window.removeEventListener("mousemove", onMouseMove)
      renderer.setAnimationLoop(null)
      const canvas = renderer.domElement
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas)
      material.dispose()
      geometry.dispose()
      renderer.dispose()
    }
  }, [reduced])

  if (reduced || webglFailed) {
    return (
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 haze-layer ${className}`}
      >
        <div className="absolute inset-0 grid-layer opacity-55" />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  )
}
