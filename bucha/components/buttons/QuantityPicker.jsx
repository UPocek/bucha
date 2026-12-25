import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

const MAX_QUANTITY = 99;

const sizes = {
    lg: {
        wrapper: 'w-37.5',
        button: 'w-12.5 text-[35px]',
        input: 'text-[18px]',
    },
    sm: {
        wrapper: 'w-25',
        button: 'w-7.5 pb-0.5 text-[22px] leading-[1.3]',
        input: 'text-[16px]',
    },
};

export default function QuantityPicker({ quantity, onChange, size = 'lg' }) {
    const t = useTranslations('accessibility');
    // What the customer is typing. An empty or zero value is never passed on as a quantity.
    const [draft, setDraft] = useState(null);
    const styles = sizes[size];
    const buttonClassName = cn(
        'cursor-pointer rounded-(--BorderRadius) border-0 bg-(--BG) transition-colors duration-250 hover:bg-(--BGHover) disabled:cursor-default disabled:opacity-40',
        styles.button,
    );

    function handleType(event) {
        const digits = event.target.value.replace(/\D/g, '').slice(0, 2);

        setDraft(digits);

        if (Number(digits) >= 1) {
            onChange(Number(digits));
        }
    }

    function handleStep(step) {
        setDraft(null);
        onChange(Math.min(MAX_QUANTITY, Math.max(1, quantity + step)));
    }

    return (
        <div
            className={cn(
                'flex shrink-0 items-center justify-between rounded-(--BorderRadius) border border-(--Primary) text-[1rem]',
                styles.wrapper,
            )}>
            <button
                type="button"
                className={buttonClassName}
                aria-label={t('decreaseQuantity')}
                disabled={quantity <= 1}
                onClick={() => handleStep(-1)}>
                -
            </button>
            <input
                className={cn('w-[2em] border-0 text-center outline-none', styles.input)}
                type="text"
                inputMode="numeric"
                aria-label={t('quantity')}
                value={draft ?? quantity}
                onChange={handleType}
                onBlur={() => setDraft(null)}
            />
            <button
                type="button"
                className={buttonClassName}
                aria-label={t('increaseQuantity')}
                disabled={quantity >= MAX_QUANTITY}
                onClick={() => handleStep(1)}>
                +
            </button>
        </div>
    );
}
