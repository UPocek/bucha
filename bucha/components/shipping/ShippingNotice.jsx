import { useTranslations } from 'next-intl';

import { useIsShippingPaused } from '@/lib/shipping-pause';

export default function ShippingNotice() {
    const isPaused = useIsShippingPaused();
    const t = useTranslations('shippingPause');

    if (!isPaused) {
        return null;
    }

    // On phones the menu floats above the page and pages leave 5rem for it, so the notice moves into that space.
    return (
        <p
            role="note"
            className="bg-(--SecundaryAccentColor) px-[5%] py-2.5 text-center text-[16px] leading-[1.4] font-semibold text-(--Primary) max-[900px]:mt-20 max-[900px]:-mb-20 max-[900px]:text-[15px]">
            {t('notice')}
        </p>
    );
}
