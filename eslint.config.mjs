import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

const config = [
	...nextCoreWebVitals,
	...nextTypeScript,
	{
		ignores: [
			".next/**",
			"node_modules/**",
			"next-env.d.ts",
			"public/assets/models/**",
		],
	},
];

export default config;
