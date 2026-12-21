import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // The CLI based config reader failed to parse valid `tsc --showConfig` output here.
    useTypeScriptCli: false,
  },
};

export default nextConfig;
