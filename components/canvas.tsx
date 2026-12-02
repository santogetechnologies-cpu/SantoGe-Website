"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const vertexShader = `
      uniform float time;
      uniform vec2 uMouse;
      uniform int uShape;
      varying vec3 vNormal;
      varying vec2 vUv;
      varying float vDisplacement;

      // Simplex 3D Noise
      vec4 permute(vec4 x) {
        return mod(((x*34.0)+1.0)*x, 289.0);
      }
      vec4 taylorInvSqrt(vec4 r) {
        return 1.79284291400159 - 0.85373472095314 * r;
      }
      float snoise(vec3 v) {
        const vec2 C = vec2(1.0/6.0, 1.0/3.0);
        const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
        
        // First corner
        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);
        
        // Other corners
        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);
        
        vec3 x1 = x0 - i1 + C.xxx;
        vec3 x2 = x0 - i2 + C.yyy;
        vec3 x3 = x0 - D.yyy;
        
        // Permutations
        i = mod(i, 289.0);
        vec4 p = permute(permute(permute(
                i.z + vec4(0.0, i1.z, i2.z, 1.0))
              + i.y + vec4(0.0, i1.y, i2.y, 1.0))
              + i.x + vec4(0.0, i1.x, i2.x, 1.0));
            
        // Gradients
        float n_ = 1.0/7.0;
        vec3 ns = n_ * D.wyz - D.xzx;
        
        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
        
        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_);
        
        vec4 x = x_ *ns.x + ns.yyyy;
        vec4 y = y_ *ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);
        
        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);
        
        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));
        
        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
        
        vec3 p0 = vec3(a0.xy, h.x);
        vec3 p1 = vec3(a0.zw, h.y);
        vec3 p2 = vec3(a1.xy, h.z);
        vec3 p3 = vec3(a1.zw, h.w);
        
        // Normalise gradients
        vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
        p0 *= norm.x;
        p1 *= norm.y;
        p2 *= norm.z;
        p3 *= norm.w;
        
        // Mix final noise value
        vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
        m = m * m;
        return 42.0 * dot(m*m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
      }

      void main() {
          vUv = uv;
          vNormal = normal;
          
          // Base position
          vec3 newPosition = position;
          
          // Time variables for animation
          float slowTime = time * 0.2;
          float mediumTime = time * 0.5;
          float fastTime = time * 1.0;
          
          // Mouse influence
          float mouseInfluence = 0.5 + uMouse.x * 0.5;
          float mouseAmplitude = 0.3 + uMouse.y * 0.7;
          
          // Noise-based displacement
          float noiseFreq = 1.5;
          float noiseAmp = 0.4;
          float noise = snoise(vec3(position.x * noiseFreq + slowTime, 
                                   position.y * noiseFreq + slowTime, 
                                   position.z * noiseFreq + slowTime));
          
          // Elastic wave displacement
          float elasticWave = sin(position.x * 3.0 + mediumTime) * 
                             cos(position.y * 2.0 + fastTime) * 
                             sin(position.z * 2.5 + slowTime);
          
          // Combine displacements with shape-specific variations
          float displacement = 0.0;
          
          if (uShape == -1) {
              // Default: Fluid elastic motion
              displacement = noise * noiseAmp + elasticWave * 0.2;
              displacement *= mouseAmplitude;
          } else if (uShape == 0) {
              // Pulsating sphere
              displacement = sin(slowTime * 2.0) * 0.3 + noise * 0.2;
          } else if (uShape == 1) {
              // Rippling waves
              displacement = sin(position.x * 4.0 + fastTime) * 
                            sin(position.y * 4.0 + fastTime) * 0.3;
          } else if (uShape == 2) {
              // Elastic bounce
              displacement = sin(mediumTime) * cos(position.y * 3.14 + slowTime) * 0.5;
          } else if (uShape == 3) {
              // Spiral twist
              float angle = position.y * 3.0 + mediumTime;
              displacement = sin(angle) * cos(position.x * 2.0 + slowTime) * 0.4;
          } else if (uShape == 4) {
              // Ripple outward
              float dist = length(position.xy);
              displacement = sin(dist * 10.0 - fastTime * 2.0) * 0.15;
          } else if (uShape == 5) {
              // Morphing blob
              displacement = sin(position.x * position.y * 2.0 + mediumTime) * 0.4;
          }
          
          // Apply displacement along normal
          newPosition += normal * displacement;
          vDisplacement = displacement;
          
          gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
      }
    `

    const fragmentShader = `
      uniform float time;
      uniform int uShape;
      varying vec3 vNormal;
      varying vec2 vUv;
      varying float vDisplacement;

      void main() {
          // Create vibrant red/pink palette
          vec3 lightPink = vec3(1.0, 0.7, 0.8);
          vec3 mediumPink = vec3(1.0, 0.5, 0.6);
          vec3 brightRed = vec3(1.0, 0.3, 0.4);
          vec3 deepRed = vec3(0.9, 0.2, 0.3);
          
          // Use displacement and time to mix between colors
          float colorMix = 0.5 + 0.5 * sin(vDisplacement * 3.0 + time * 0.5);
          float timeMix = 0.5 + 0.5 * sin(time * 0.3);
          
          vec3 baseColor = mix(
              mix(lightPink, mediumPink, colorMix),
              mix(brightRed, deepRed, colorMix),
              timeMix
          );
          
          // Add subtle variations based on normals
          vec3 normalColor = 0.5 + 0.5 * vNormal;
          baseColor += normalColor * 0.1;
          
          // Add shape-specific color variations
          if (uShape >= 0) {
              float shapeFactor = float(uShape) / 5.0;
              baseColor = mix(baseColor, brightRed, shapeFactor * 0.3);
          }
          
          // Add subtle pulsing glow
          float glow = 0.05 * sin(time * 0.5);
          baseColor += glow;
          
          // Ensure colors are in valid range
          baseColor = clamp(baseColor, 0.0, 1.0);
          
          gl_FragColor = vec4(baseColor, 0.8);
      }
    `

    const canvas = canvasRef.current
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 3

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0) // Transparent background

    // Create two spheres with different geometries
    const geometry1 = new THREE.SphereGeometry(0.75, 128, 128)
    const geometry2 = new THREE.SphereGeometry(0.6, 128, 128)

    // Shader materials
    const material1 = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0.0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uShape: { value: -1 },
      },
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
      transparent: true,
    })

    const material2 = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0.0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uShape: { value: -1 },
      },
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
      transparent: true,
    })

    // Create meshes
    const sphere1 = new THREE.Mesh(geometry1, material1)
    sphere1.position.x = 1.2
    sphere1.position.y = 0.3
    scene.add(sphere1)

    const sphere2 = new THREE.Mesh(geometry2, material2)
    sphere2.position.x = -0.8
    sphere2.position.y = -0.4
    scene.add(sphere2)

    // Animation parameters
    let mouseX = 0
    let mouseY = 0
    const windowHalfX = window.innerWidth / 2
    const windowHalfY = window.innerHeight / 2

    // Animation loop
    function animate() {
      requestAnimationFrame(animate)

      // Update time uniforms with slightly different speeds for variation
      material1.uniforms.time.value += 0.03
      material2.uniforms.time.value += 0.04

      // Apply smooth rotation based on mouse
      sphere1.rotation.y += 0.005
      sphere1.rotation.x += 0.003
      sphere2.rotation.y += 0.004
      sphere2.rotation.x += 0.002

      // Gentle floating motion
      sphere1.position.y = 0.3 + Math.sin(material1.uniforms.time.value * 0.5) * 0.1
      sphere2.position.y = -0.4 + Math.sin(material2.uniforms.time.value * 0.4) * 0.1

      renderer.render(scene, camera)
    }
    animate()

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener("resize", handleResize)

    // Mouse movement
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX - windowHalfX
      mouseY = event.clientY - windowHalfY

      // Update shader uniforms
      material1.uniforms.uMouse.value.x = (event.clientX / window.innerWidth) * 2 - 1
      material1.uniforms.uMouse.value.y = -(event.clientY / window.innerHeight) * 2 + 1
      material2.uniforms.uMouse.value.x = (event.clientX / window.innerWidth) * 2 - 1
      material2.uniforms.uMouse.value.y = -(event.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener("mousemove", handleMouseMove)

    // Hover effects for service items
    const effects = document.querySelectorAll(".effect")
    const hoverInfo = document.querySelector(".hover-info-container h3")

    effects.forEach((effect) => {
      effect.addEventListener("mouseenter", () => {
        const effectId = Number.parseInt(effect.getAttribute("data-effect") || "-1")
        const description = effect.getAttribute("data-description-test")

        // Apply effect to both spheres with slight variation
        material1.uniforms.uShape.value = effectId
        material2.uniforms.uShape.value = (effectId + 2) % 6 // Different effect on second sphere

        if (hoverInfo) {
          hoverInfo.textContent = description || ""
        }
      })

      effect.addEventListener("mouseleave", () => {
        material1.uniforms.uShape.value = -1
        material2.uniforms.uShape.value = -1

        if (hoverInfo) {
          hoverInfo.textContent = " "
        }
      })
    })

    // Random effects - occasionally change shape
    const randomEffectInterval = setInterval(() => {
      if (material1.uniforms.uShape.value === -1) {
        // Only apply if not being hovered
        const randomEffect = Math.floor(Math.random() * 6)
        material1.uniforms.uShape.value = randomEffect
        material2.uniforms.uShape.value = (randomEffect + 3) % 6

        setTimeout(() => {
          material1.uniforms.uShape.value = -1
          material2.uniforms.uShape.value = -1
        }, 2000) // Reset after 2 seconds
      }
    }, 8000) // Try a random effect every 8 seconds

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
      clearInterval(randomEffectInterval)

      // Clean up event listeners on effects
      effects.forEach((effect) => {
        effect.removeEventListener("mouseenter", () => {})
        effect.removeEventListener("mouseleave", () => {})
      })

      // Dispose of Three.js resources
      geometry1.dispose()
      geometry2.dispose()
      material1.dispose()
      material2.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      id="canvas"
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  )
}
