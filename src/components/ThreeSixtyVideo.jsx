import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import styled from 'styled-components';
import { FaPlay } from 'react-icons/fa';

const VideoContainer = styled.div`
  width: 100%;
  height: 500px;
  position: relative;
  background: #000;
  border-radius: 20px;
  overflow: hidden;
  border: 2px solid var(--color-primary);
  box-shadow: 0 0 30px rgba(0, 240, 255, 0.2);
  margin: 40px 0;

  @media (max-width: 768px) {
    height: 300px;
  }
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.6);
  z-index: 10;
  transition: opacity 0.5s ease;
  opacity: ${props => (props.playing ? 0 : 1)};
  pointer-events: ${props => (props.playing ? 'none' : 'all')};
`;

const PlayButton = styled.button`
  background: var(--color-primary);
  border: none;
  border-radius: 50%;
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 0 20px var(--color-primary);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 0 40px var(--color-primary);
  }

  svg {
    font-size: 30px;
    color: #000;
    margin-left: 5px; /* Visual adjustment */
  }
`;

const InstructionText = styled.p`
  color: #fff;
  margin-top: 20px;
  font-family: var(--font-heading);
  letter-spacing: 2px;
  text-transform: uppercase;
  font-size: 0.9rem;
  text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
`;

const VideoSphere = ({ videoUrl, playing }) => {
  const meshRef = useRef();
  const [video] = useState(() => {
    const vid = document.createElement('video');
    vid.src = videoUrl;
    vid.crossOrigin = 'Anonymous';
    vid.loop = true;
    vid.muted = true;
    vid.playsInline = true;
    return vid;
  });

  useEffect(() => {
    if (playing) {
      video.play().catch(e => console.error("Video play failed", e));
    } else {
      video.pause();
    }
  }, [playing, video]);

  useFrame(() => {
    if (meshRef.current && playing) {
      meshRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <mesh ref={meshRef} scale={[-1, 1, 1]}>
      <sphereGeometry args={[500, 60, 40]} />
      <meshBasicMaterial>
        <videoTexture attach="map" args={[video]} />
      </meshBasicMaterial>
    </mesh>
  );
};

const ThreeSixtyVideo = ({ videoUrl }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <VideoContainer>
      <Overlay playing={playing}>
        <PlayButton onClick={() => setPlaying(true)}>
          <FaPlay />
        </PlayButton>
        <InstructionText>Click to Experience 360° Vision</InstructionText>
      </Overlay>

      <Canvas camera={{ position: [0, 0, 0.1], fov: 75 }}>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={-0.5}
          autoRotate={false}
        />
        <VideoSphere videoUrl={videoUrl || "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/15/Surfing_360_Degrees_-_The_Vellamo_Pumptrack_with_Legendary_Surfer_Kaapo.webm/Surfing_360_Degrees_-_The_Vellamo_Pumptrack_with_Legendary_Surfer_Kaapo.webm.480p.vp9.webm"} playing={playing} />
      </Canvas>
    </VideoContainer>
  );
};

export default ThreeSixtyVideo;
