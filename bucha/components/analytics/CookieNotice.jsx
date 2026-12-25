import Link from 'next/link';
import { useTranslations } from 'next-intl';

import ActionButton from '@/components/buttons/ActionButton';
import { saveAnalyticsChoice, useIsCookieNoticeOpen } from '@/lib/analytics';

export default function CookieNotice() {
    const isOpen = useIsCookieNoticeOpen();
    const t = useTranslations('cookieNotice');

    if (!isOpen) {
        return null;
    }

    return (
        <section
            aria-label={t('label')}
            className="fixed bottom-4 left-4 z-40 max-w-105 rounded-(--BorderRadius) border border-(--OutOfFocus) bg-(--BG) p-5 text-(--Primary) shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)] max-[769px]:inset-x-3 max-[769px]:bottom-3 max-[769px]:max-w-none max-[769px]:p-4">
            <p className="text-[15px] leading-[1.5]">
                {t('text')}{' '}
                <Link href="/uslovi/politika-privatnosti" className="underline">
                    {t('policy')}
                </Link>
            </p>
            {/* Both answers look the same on purpose: declining has to be as easy as accepting. */}
            <div className="mt-4 grid grid-cols-2 gap-3 [&>button]:w-full">
                <ActionButton buttonText={t('decline')} action={() => saveAnalyticsChoice('declined')} />
                <ActionButton buttonText={t('accept')} action={() => saveAnalyticsChoice('accepted')} />
            </div>
        </section>
    );
}
