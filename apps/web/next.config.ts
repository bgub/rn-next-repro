import { withGluestackUI } from "@gluestack/ui-next-adapter";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  transpilePackages: [
    "nativewind",
    "@gluestack-ui/core",
    "@gluestack-ui/nativewind-utils",
    "@gluestack-ui/utils",
    "react-native-css-interop",
    "react-native-reanimated",
  ],
};

export default withGluestackUI(nextConfig);
