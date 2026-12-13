import type { NextConfig } from "next";

// Keep previously published photo URLs working, including old shared links.
const legacyPhotos: Record<string, string[]> = {
  "headerpreview/": [
    "babyspa.jpg", "infantroom.png", "location.png", "price.jpg", "reservation.png", "spa.png",
    "vip.jpg", "vvip.jpg",
  ],
  "": [
    "infantroom.jpg", "location2.png", "moms-class.png", "private.jpg",
  ],
  "main/": [
    "homepage_3.jpg", "homepage_4.jpg", "homepage_6.jpg", "homepage_7.jpg", "homepage_8.jpg",
  ],
  "momclass/": [
    "strength-momclass1.png", "strength-momclass2.png", "strength-momclass3.png",
  ],
  "momclass/us/": [
    "book.jpg", "casting.jpg", "cues.jpg", "discharge.jpg", "first-aid.jpg", "pediatric.jpg",
    "photo.jpg", "pilates.jpg",
  ],
  "room/": [
    "medela.jpeg",
  ],
  "spa/": [
    "after1.jpeg", "after1.jpg", "after2.jpg", "after3.jpg", "after4.jpeg", "after4.jpg",
    "after5.jpg", "after6.jpg", "breast1.jpg", "breast2.jpg", "breast3.jpg", "breast4.jpg",
    "breast5.jpg", "headspa2.jpg", "headspa3.jpg", "headspa4.jpg", "pre1.jpg", "pre2.jpg",
    "pre3.jpg", "pre4.jpg", "pre5.jpg", "spa_1.png", "spa_main.png", "thalac2.jpg",
  ],
  "spa/us/": [
    "after-1.jpg", "after-2.jpg", "after-3.jpg", "after-4.jpg", "after-5.jpg",
    "bento-atmosphere.jpg", "bento-thalac.jpg", "breast-2.jpg", "breast-3.jpg", "breast-4.jpg",
    "breast-5.jpg", "headspa-1.jpg", "headspa-2.jpg", "pre-1.jpg", "pre-3.jpg", "pre-4.jpg",
    "pre-5.jpg", "thalac.jpg",
  ],
};

const nextConfig: NextConfig = {
  // Leave the lower-left film and room controls accessible on small previews.
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.pstatic.net",
      },
      {
        protocol: "https",
        hostname: "**.naver.com",
      },
      {
        protocol: "https",
        hostname: "**.naver.net",
      },
      {
        protocol: "https",
        hostname: "**.public.blob.vercel-storage.com",
      },
    ],
  },
  async rewrites() {
    return Object.entries(legacyPhotos).flatMap(([folder, photos]) =>
      photos.map((photo) => {
        // after1 and after4 each had different JPG and JPEG originals.
        const suffix = folder === "spa/" && photo.endsWith(".jpeg") ? "-jpeg.webp" : ".webp";
        const base = "/img/" + folder;
        return { source: base + photo, destination: base + photo.replace(/\.\w+$/, suffix) };
      })
    );
  },
  async headers() {
    return [{
      source: "/admin/:path*",
      headers: [
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        { key: "X-Frame-Options", value: "DENY" },
      ],
    }];
  },
  async redirects() {
    return [
      {
        source: "/reservation",
        destination: "/ko/reservation",
        permanent: true,
      },
      {
        source: "/reservation/price",
        destination: "/ko/reservation/price",
        permanent: true,
      },
      {
        source: "/room-suites/prestige",
        destination: "/ko/room-suites/prestige",
        permanent: true,
      },
      {
        source: "/room-suites/vip",
        destination: "/ko/room-suites/vip",
        permanent: true,
      },
      {
        source: "/room-suites/vvip",
        destination: "/ko/room-suites/vvip",
        permanent: true,
      },
      {
        source: "/the-helia/about",
        destination: "/ko/the-helia/about",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
