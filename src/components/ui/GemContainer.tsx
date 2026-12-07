"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Center, Environment, OrbitControls, useGLTF } from "@react-three/drei";

const modelPath =
	(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/assets/models/gem.glb";

export default function GemContainer() {
	return (
		<Canvas camera={{ fov: 60 }}>
			<Suspense>
				<mesh scale={1.25}>
					<Center>
						<Model />
					</Center>
				</mesh>
			</Suspense>
			<OrbitControls
				makeDefault
				autoRotate
				enableZoom={false}
				minPolarAngle={Math.PI / 2}
				maxPolarAngle={Math.PI / 2}
				enablePan={false}
			/>
			<ambientLight intensity={0.5} />
			<Environment preset="city" />
		</Canvas>
	);
}

function Model() {
	const { scene } = useGLTF(modelPath);

	return <primitive object={scene} />;
}

useGLTF.preload(modelPath);
