/** @type {import('next').NextConfig} */
const config = {
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      ...['about','construction','contact','services','projects'].map(page => ({ source: '/'+page+'.html', destination: '/'+page, permanent: true })),
    ];
  },
};
export default config;
