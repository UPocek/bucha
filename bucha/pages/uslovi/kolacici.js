import { useTranslations } from 'next-intl';

import ActionButton from '@/components/buttons/ActionButton';
import LocalizedLegalPage from '@/components/content/LocalizedLegalPage';
import { isAnalyticsEnabled, reopenCookieNotice } from '@/lib/analytics';
import { legalPages } from '@/lib/legal-pages';
import { getMessages } from '@/lib/messages';

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

export default function CookiesPage() {
    const t = useTranslations('cookieNotice');

    return (
        <LocalizedLegalPage page={legalPages.cookies}>
            {isAnalyticsEnabled && <ActionButton buttonText={t('change')} action={reopenCookieNotice} />}
        </LocalizedLegalPage>
    );
}
