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
		<Canvas>
			<Suspense>
				<mesh scale={1.5}>
					<Center>
						<Model />
					</Center>
				</mesh>
			</Suspense>
			<PerspectiveCamera fov={60} />
			<OrbitControls
				makeDefault
				autoRotate
				enableZoom={false}
				minPolarAngle={Math.PI / 2}
				maxPolarAngle={Math.PI / 2}
			/>
			<PerspectiveCamera />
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
