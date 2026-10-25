import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sin la optimización de Vercel: la cuota gratis de transformaciones (5.000/mes)
  // se agota entre todos los proyectos. Las fotos ya están en WebP ligero.
  images: { unoptimized: true },
};

export default nextConfig;
