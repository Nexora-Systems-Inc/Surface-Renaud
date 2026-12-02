import type { NextConfig } from "next";

// Private @nexora-systems-inc/planner-* packages are disconnected so production
// installs without NPM_TOKEN. Restore transpilePackages for those packages
// when they are dependencies again.
const nextConfig: NextConfig = { async redirects() { return [{source:'/',destination:'/en',permanent:true},{source:'/services',destination:'/en/services',permanent:true},{source:'/gallery',destination:'/en/gallery',permanent:true}]; } };

export default nextConfig;
