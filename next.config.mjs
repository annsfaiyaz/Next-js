/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      domains: [
        "m.media-amazon.com",  // IMDb / Amazon images
        "via.placeholder.com", // External fallback
      ],
    },
  };
  
  export default nextConfig;
  