// Website Link :-  https://nextjs.org/docs/app/building-your-application/optimizing/images
/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'http',
                hostname: 'www.menucool.com',
                port: '',
            },
        ],
    },
};

export default nextConfig;
