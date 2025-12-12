import { withGluestackUI } from "@gluestack/ui-next-adapter";
import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  transpilePackages: [
    "ui",
    "nativewind",
    "@gluestack-ui/core",
    "@gluestack-ui/utils",
    'react-native-svg',
    "react-native-css-interop",
    "react-native-reanimated",
  ],
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      // Transform all direct `react-native` imports to `react-native-web`
      "react-native$": "react-native-web",
    };
    config.resolve.extensions = [
      ".web.js",
      ".web.jsx",
      ".web.ts",
      ".web.tsx",
      ...config.resolve.extensions,
    ];
    return config;
  },
  turbopack: {
    root: path.join(__dirname, '../..'),
    resolveAlias: {
      'react-native$': 'react-native-web',
      'react-native/(.*)$': 'react-native-web/$1',
    },
    resolveExtensions: [
      '.web.js',
      '.web.jsx',
      '.web.ts',
      '.web.tsx',
      // we need to merge with the default extensions
      '.js',
      '.mjs',
      '.tsx',
      '.ts',
      '.jsx',
      '.json',
      '.wasm',
    ],
  },
};

export default withGluestackUI(nextConfig);
