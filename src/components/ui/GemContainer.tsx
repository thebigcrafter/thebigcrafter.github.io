"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import {
	Center,
	Environment,
	OrbitControls,
	PerspectiveCamera,
	useGLTF,
} from "@react-three/drei";

export default function () {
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
	const { scene } = useGLTF("../assets/models/gem.glb");

	return <primitive object={scene} />;
}

useGLTF.preload("../assets/models/gem.glb");
