import { useRouter } from 'next/router';
import { useEffect } from 'react';

import { pauseRecordingOnPrivatePages, resumeRecordingOnPublicPages, startAnalytics } from '@/lib/analytics';
import CookieNotice from './CookieNotice';

export default function VisitorStatistics() {
    const router = useRouter();

    useEffect(() => {
        // The page comes first: wait until the browser has nothing better to do.
        if (window.requestIdleCallback) {
            const id = window.requestIdleCallback(() => startAnalytics(), { timeout: 3000 });

            return () => window.cancelIdleCallback(id);
        }

        const id = setTimeout(startAnalytics, 1500);

        return () => clearTimeout(id);
    }, []);

    useEffect(() => {
        router.events.on('routeChangeStart', pauseRecordingOnPrivatePages);
        router.events.on('routeChangeComplete', resumeRecordingOnPublicPages);

        return () => {
            router.events.off('routeChangeStart', pauseRecordingOnPrivatePages);
            router.events.off('routeChangeComplete', resumeRecordingOnPublicPages);
        };
    }, [router.events]);

    return <CookieNotice />;
}
