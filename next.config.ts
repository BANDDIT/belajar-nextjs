import type { NextConfig } from "next";
import {hostname} from "os";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true
    /*
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images-cdn.openxcell.com",
        pathname: "/**"
      },
      {
        protocol: "https",
        hostname: "img.icons8.com",
        pathname: "/**"
      }
    ]
    */
  }
};

export default nextConfig;
