import { cn } from '@/lib/utils';

export default function ActionButton({ buttonText, action, main = true, disabled = false }) {
    return (
        <button
            type="button"
            onClick={action}
            disabled={disabled}
            className={cn(
                'flex w-fit cursor-pointer items-center justify-center rounded-(--BorderRadius) border-0 px-7 py-3.5 text-[16px] font-semibold no-underline transition-colors duration-250 disabled:cursor-default disabled:opacity-60 max-[769px]:px-5 max-[769px]:py-2.5',
                main
                    ? 'bg-(--Primary) text-(--BG) hover:bg-(--PrimaryHover)'
                    : 'bg-(--BG) text-(--Primary) hover:bg-(--BGHover)',
            )}>
            {buttonText}
        </button>
    );
}
