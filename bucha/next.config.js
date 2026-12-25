const path = require('path');
const { locales, defaultLocale } = require('./lib/i18n');

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    i18n: {
        locales,
        defaultLocale,
        localeDetection: false,
    },
    // Drinks are no longer sold. Old links and search results lead to the closest page instead.
    async redirects() {
        return [
            { source: '/kombuha', destination: '/prodaja', permanent: true },
            {
                source: '/proizvodi/kombuha-05l-hibiskus',
                destination: '/uputstva/druga-fermentacija',
                permanent: true,
            },
        ];
    },
    turbopack: {
        root: path.join(__dirname),
    },
};

module.exports = nextConfig;
