import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Grid, Text, Edges } from '@react-three/drei';
import * as THREE from 'three';
import { useDesignStore } from '../store/useDesignStore';

function RoomMesh({ room, isSelected, onClick }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  // Position comes in as center [x, y, z] and y is floor level (0), so we offset by height/2 for center
  const [w, h, d] = room.dimensions;
  
  return (
    <group position={[room.position[0], h / 2, room.position[2]]}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick(room.id);
        }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
      >
        <boxGeometry args={[w - 0.2, h, d - 0.2]} />
        <meshStandardMaterial 
          color={room.color} 
          transparent={true} 
          opacity={isSelected ? 0.9 : 0.6}
          roughness={0.2}
          metalness={0.1}
          emissive={hovered ? "#333333" : "#000000"}
        />
        <Edges
          linewidth={isSelected ? 3 : 1}
          threshold={15}
          color={isSelected ? "#8a2be2" : "#ffffff"}
        />
      </mesh>
      {/* Floor plane specifically for this room */}
      <mesh position={[0, -h/2 + 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[w - 0.2, d - 0.2]} />
        <meshStandardMaterial color={room.color} roughness={0.8} />
      </mesh>

      {/* Label */}
      <Text
        position={[0, h/2 + 0.5, 0]}
        fontSize={0.8}
        color={isSelected ? "#8a2be2" : "#ffffff"}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.05}
        outlineColor="#000000"
      >
        {room.name}
      </Text>
    </group>
  );
}

function Ground({ width, length }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
      <planeGeometry args={[width + 4, length + 4]} />
      <meshStandardMaterial color="#2d2d2d" roughness={1} />
      <Grid 
        infiniteGrid 
        fadeDistance={50} 
        sectionColor={"#444"} 
        cellColor={"#222"} 
        cellSize={1} 
        sectionSize={5} 
      />
    </mesh>
  );
}

export default function CanvasRenderer() {
  const { blueprint, selectedRoomId, setSelectedRoom } = useDesignStore();

  const handlePointerMissed = () => {
    setSelectedRoom(null);
  };

  return (
    <div className="w-full h-screen absolute top-0 left-0 bg-zinc-950">
      <Canvas 
        shadows 
        camera={{ position: [0, 20, 30], fov: 45 }}
        onPointerMissed={handlePointerMissed}
      >
        <ambientLight intensity={0.5} />
        <directionalLight 
          position={[10, 20, 10]} 
          intensity={1} 
          castShadow 
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-10, 10, -10]} intensity={0.5} color="#8a2be2" />
        <pointLight position={[10, 5, -10]} intensity={0.5} color="#00d2ff" />

        {blueprint ? (
          <>
            <Ground width={blueprint.plot.width} length={blueprint.plot.length} />
            {blueprint.rooms.map((room) => (
              <RoomMesh 
                key={room.id} 
                room={room} 
                isSelected={selectedRoomId === room.id}
                onClick={setSelectedRoom}
              />
            ))}
          </>
        ) : (
          <Grid infiniteGrid fadeDistance={50} sectionColor={"#444"} cellColor={"#222"} />
        )}
        
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          maxPolarAngle={Math.PI / 2 - 0.05} // don't go below ground
        />
      </Canvas>

      {!blueprint && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="glass-panel p-6 px-10 rounded-full animate-bounce mt-32">
            <p className="text-zinc-300 font-medium tracking-widest uppercase text-sm">
              Configure parameters on the left and Generate
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
