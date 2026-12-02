"use client"

import React from "react"

export default function KineticBloom() {
  return (
    <div className="flex justify-center items-center my-12">
      <style>{`
        @keyframes bloomWhite {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
            filter: blur(20px);
          }
          35% {
            opacity: 1;
            filter: blur(4px);
            transform: var(--burst-pos) scale(1.15) rotate(var(--rot));
          }
          100% {
            transform: var(--final-pos) scale(1) rotate(0deg);
            opacity: 1;
            filter: blur(0) drop-shadow(0 10px 20px rgba(0,0,0,0.08));
          }
        }

        @keyframes sweep {
          to { 
            transform: translateX(150%) rotate(-45deg); 
          }
        }

        @keyframes float {
          0%, 100% { 
            transform: translateY(0); 
          }
          50% { 
            transform: translateY(-12px); 
          }
        }

        .kinetic-container {
          position: relative;
          width: 280px;
          height: 280px;
          display: flex;
          justify-content: center;
          align-items: center;
          animation: float 8s ease-in-out infinite 2.2s;
        }

        .kinetic-petal {
          width: 140px;
          height: 140px;
          object-fit: contain;
          opacity: 0;
          position: absolute;
          top: 50%;
          left: 50%;
          margin-top: -70px;
          margin-left: -70px;
          filter: blur(10px);
          animation: bloomWhite 2.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .kinetic-petal.p1 {
          --burst-pos: translate(-130%, -130%);
          --final-pos: translate(-50%, -50%);
          --rot: -30deg;
          animation-delay: 0.1s;
        }

        .kinetic-petal.p2 {
          --burst-pos: translate(130%, -130%);
          --final-pos: translate(50%, -50%);
          --rot: 30deg;
          animation-delay: 0.2s;
        }

        .kinetic-petal.p3 {
          --burst-pos: translate(-130%, 130%);
          --final-pos: translate(-50%, 50%);
          --rot: -60deg;
          animation-delay: 0.3s;
        }

        .kinetic-petal.p4 {
          --burst-pos: translate(130%, 130%);
          --final-pos: translate(50%, 50%);
          --rot: 60deg;
          animation-delay: 0.4s;
        }

        .kinetic-shimmer {
          position: absolute;
          width: 150%;
          height: 100%;
          background: linear-gradient(
            120deg,
            rgba(255,255,255,0) 30%,
            rgba(255,255,255,0.8) 50%,
            rgba(255,255,255,0) 70%
          );
          transform: translateX(-150%) rotate(-45deg);
          animation: sweep 2s ease-in-out forwards;
          animation-delay: calc(2.2s - 0.2s);
          pointer-events: none;
          z-index: 10;
        }
      `}</style>

      <div className="kinetic-container">
        <div className="kinetic-shimmer"></div>
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/santoge%20%281%29-i2WXSFBN23rJRabuuWyKMJ0b262tZY.png"
          alt="Petal 1"
          className="kinetic-petal p1"
        />
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/santoge%20%282%29-Q7be2v7JclaTum188XfVj7mtB2PhJE.png"
          alt="Petal 2"
          className="kinetic-petal p2"
        />
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/santoge%20%283%29-nWYZ06DNcG6BQF4FUoGX8SS38S8OaC.png"
          alt="Petal 3"
          className="kinetic-petal p3"
        />
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/santoge%20%284%29-uapo4fXZMTDJRTfQyqhf1PjHRSBi7Q.png"
          alt="Petal 4"
          className="kinetic-petal p4"
        />
      </div>
    </div>
  )
}
