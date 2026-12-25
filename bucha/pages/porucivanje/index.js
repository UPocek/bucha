import Footer from '@/components/footer/Footer';
import NavWrapper from '@/components/nav/Navbar';
import { useCart } from '@/context/CartContext';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import SeoHead from '@/components/seo/SeoHead';
import { track } from '@/lib/analytics';
import { getProductImagePath, normalizeCartItem } from '@/lib/catalog';
import { getShipping, getShippingLabel } from '@/lib/shipping';
import { useIsShippingPaused } from '@/lib/shipping-pause';
import { cn } from '@/lib/utils';
import { baseUrl, mainCurrency, supportedCountries } from '../_app';
import ActionButton from '@/components/buttons/ActionButton';
import { Input } from '@/components/ui/input';
import { SelectSearch } from '@/components/ui/SelectSearch';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import { getMessages } from '@/lib/messages';

const DRAFT_KEY = 'checkoutDraft';

const emptyOrder = {
    email: '',
    phone: '',
    name: '',
    surname: '',
    address: '',
    city: '',
    postalCode: '',
    country: supportedCountries[0],
    note: '',
};

// In the order they appear on the page. `autoComplete` lets the browser fill them in.
const contactFields = [
    { name: 'email', type: 'email', autoComplete: 'email', inputMode: 'email' },
    { name: 'phone', type: 'tel', autoComplete: 'tel', inputMode: 'tel' },
];
const addressFields = [
    { name: 'name', autoComplete: 'given-name', half: true },
    { name: 'surname', autoComplete: 'family-name', half: true },
    { name: 'address', autoComplete: 'street-address' },
    { name: 'city', autoComplete: 'address-level2' },
    { name: 'postalCode', autoComplete: 'postal-code', inputMode: 'numeric' },
];

const errorMessageKeys = {
    email: 'invalidEmail',
    phone: 'invalidPhone',
    name: 'invalidName',
    surname: 'invalidSurname',
    address: 'invalidAddress',
    city: 'invalidCity',
    postalCode: 'invalidPostalCode',
    country: 'invalidCountry',
};

function isFieldValid(name, value) {
    if (name === 'email') {
        return value.includes('@') && value.includes('.');
    }

    return value.trim().length >= (name === 'phone' ? 9 : 1);
}

// Kept only until the order is sent or the tab is closed, so a refresh does not empty the form.
function readDraft() {
    try {
        return { ...emptyOrder, ...JSON.parse(sessionStorage.getItem(DRAFT_KEY)) };
    } catch {
        return emptyOrder;
    }
}

function saveDraft(order) {
    try {
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(order));
    } catch {
        // Private browsing can block storage. The form works without it.
    }
}

function clearDraft() {
    try {
        sessionStorage.removeItem(DRAFT_KEY);
    } catch {
        // Nothing was saved.
    }
}

export async function getStaticProps({ locale }) {
    return {
        props: {
            messages: getMessages(locale),
        },
    };
}

function Field({ name, label, error, value, onChange, half, ...props }) {
    return (
        <div className={cn('mb-4', half ? 'col-span-1' : 'col-span-2')}>
            <label htmlFor={name} className="mb-1 block text-[14px] font-semibold">
                {label}
            </label>
            <Input
                id={name}
                name={name}
                value={value}
                onChange={(e) => onChange(name, e.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${name}-error` : undefined}
                className={cn('my-0 text-base', error && 'border-destructive')}
                {...props}
            />
            {error && (
                <p id={`${name}-error`} className="mt-1 text-[14px] text-red-700">
                    {error}
                </p>
            )}
        </div>
    );
}

// Rendered only in the browser, after the saved cart has been read.
function CheckoutForm({ onOrderPlaced }) {
    const router = useRouter();
    const { cartItems, emptyCart } = useCart();
    const locale = router.locale || 'sr';
    const t = useTranslations('checkout');
    const pauseT = useTranslations('shippingPause');
    const isShippingPaused = useIsShippingPaused();
    const productTranslations = useTranslations('products.names');
    const commonTranslations = useTranslations('common.localeSwitcher');

    const [order, setOrder] = useState(readDraft);
    const [errors, setErrors] = useState({});
    const [isSending, setIsSending] = useState(false);
    // State updates too late to stop a fast second click, so the click handler checks this instead.
    const isSendingRef = useRef(false);

    const localizedCartItems = cartItems.map((item) => {
        const normalizedItem = normalizeCartItem(item);

        return {
            ...normalizedItem,
            image: normalizedItem.productId ? getProductImagePath(normalizedItem.productId) : '/favicon.ico',
            displayName: normalizedItem.productId
                ? productTranslations(normalizedItem.productId)
                : normalizedItem.fallbackName || item.name || '',
        };
    });
    const orderProducts = localizedCartItems.map((item) => ({
        productId: item.productId || null,
        fallbackName: item.fallbackName || item.displayName,
        name: item.fallbackName || item.displayName,
        quantity: item.quantity,
        price: item.price,
    }));

    const subtotal = localizedCartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    const shipping = getShipping(subtotal);

    // Only what is in the cart. Nothing the customer types may be added here.
    const orderStatistics = {
        products: orderProducts.map((item) => item.productId),
        subtotal,
    };

    useEffect(() => {
        track('checkout_opened', orderStatistics);
        // Counted once per visit to the page, not on every change in the cart.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function updateField(name, value) {
        const updatedOrder = { ...order, [name]: value };

        setOrder(updatedOrder);
        saveDraft(updatedOrder);

        if (errors[name] && isFieldValid(name, value)) {
            setErrors({ ...errors, [name]: undefined });
        }
    }

    function checkOrderFilledCorrectly() {
        const invalidFields = Object.keys(errorMessageKeys).filter((name) => !isFieldValid(name, order[name]));

        setErrors(Object.fromEntries(invalidFields.map((name) => [name, t(`validation.${errorMessageKeys[name]}`)])));

        if (invalidFields.length > 0) {
            track('checkout_fields_missing', { fields: invalidFields });
            document.getElementById(invalidFields[0])?.focus();
            return false;
        }
        if (cartItems.length === 0) {
            toast.error(t('validation.emptyCart'));
            return false;
        }
        return true;
    }

    async function createOrder() {
        if (isSendingRef.current || !checkOrderFilledCorrectly()) {
            return;
        }

        isSendingRef.current = true;
        setIsSending(true);

        let data;

        try {
            const response = await fetch(`${baseUrl}/api/order`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fullName: `${order.surname.trim()} ${order.name.trim()}`,
                    email: order.email.trim(),
                    phone: order.phone.trim(),
                    address: order.address.trim(),
                    city: order.city.trim(),
                    postalCode: order.postalCode.trim(),
                    country: order.country,
                    locale: locale,
                    note: order.note,
                    products: orderProducts,
                }),
            });

            if (!response.ok) {
                throw new Error('Request failed');
            }

            data = await response.json();
        } catch (error) {
            track('order_failed', orderStatistics);
            toast.error(t('messages.failure'));
            console.error(error);
            isSendingRef.current = false;
            setIsSending(false);
            return;
        }

        // The order exists from here on, so nothing below may report a failure or allow a second try.
        track('order_placed', orderStatistics);
        onOrderPlaced();
        clearDraft();
        emptyCart();
        toast.success(t('messages.success'));
        router.replace(`/hvala/${data.id}`);
    }

    const renderField = ({ name, type = 'text', ...props }) => (
        <Field
            key={name}
            name={name}
            type={type}
            label={t(`fields.${name}`)}
            value={order[name]}
            error={errors[name]}
            onChange={updateField}
            {...props}
        />
    );

    return (
        <>
            <form onSubmit={(e) => e.preventDefault()}>
                <h2 className="mb-3 text-[2rem] leading-[1.2] font-bold">{t('contact')}</h2>
                <div className="grid grid-cols-2 gap-x-4">{contactFields.map(renderField)}</div>
                <h2 className="mt-6 mb-3 text-[2rem] leading-[1.2] font-bold">{t('details')}</h2>
                <div className="grid grid-cols-2 gap-x-4">{addressFields.map(renderField)}</div>
                {supportedCountries.length > 1 && (
                    <SelectSearch
                        items={supportedCountries}
                        selectedItem={order.country}
                        onChange={(country) => updateField('country', country)}
                        text={t('fields.country')}
                        locale={locale}
                        searchPlaceholder={commonTranslations('searchPlaceholder')}
                        emptyText={commonTranslations('empty')}
                    />
                )}
                <label htmlFor="note" className="mt-2 mb-1 block text-[14px] font-semibold">
                    {t('note')}
                </label>
                <Textarea
                    id="note"
                    name="note"
                    className="mt-0 text-base"
                    value={order.note}
                    onChange={(e) => updateField('note', e.target.value)}
                    placeholder={t('notePlaceholder')}
                />
            </form>
            <div className="flex flex-col">
                <div className="flex flex-col gap-4 border-b border-(--OutOfFocus) pb-8">
                    {localizedCartItems.map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                            <div className="flex items-start">
                                <Image
                                    className="aspect-square rounded-(--BorderRadius) object-cover"
                                    src={item.image}
                                    width={64}
                                    height={64}
                                    alt={item.displayName}
                                />
                                <div className="flex flex-col pl-4">
                                    <div className="m-0 pt-2 pr-4 text-[14px] font-extrabold">{item.displayName}</div>
                                    <div className="m-0 text-[14px]">{`x${item.quantity}`}</div>
                                </div>
                            </div>
                            <p className="m-0 pt-2 text-[14px] font-extrabold">{`${item.price * item.quantity}${mainCurrency.toLowerCase()}`}</p>
                        </div>
                    ))}
                </div>
                <div className="flex flex-col gap-4 border-b border-(--OutOfFocus) py-8">
                    <div className="flex items-center justify-between">
                        <p className="text-[14px] font-semibold">{t('summary.subtotal')}</p>
                        <p className="text-[14px]">{`${subtotal}${mainCurrency.toLowerCase()}`}</p>
                    </div>
                    <div className="flex items-center justify-between">
                        <p className="text-[14px] font-semibold">{t('summary.shipping')}</p>
                        <p className="text-[14px]">{getShippingLabel(shipping, t)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                        <p className="text-[20px] font-bold">{t('summary.total')}</p>
                        <p className="text-[20px] font-bold">{`${subtotal + shipping.price} ${mainCurrency}`}</p>
                    </div>
                    {isShippingPaused && <p className="text-[16px] font-semibold">{pauseT('order')}</p>}
                </div>
                <div className="py-8 [&>button]:w-full [&>button]:bg-(--MainAccentColor) [&>button]:text-[20px] [&>button]:font-extrabold [&>button:hover]:bg-(--MainAccentColorHover)">
                    <ActionButton
                        buttonText={isSending ? t('orderButtonSending') : t('orderButton')}
                        action={createOrder}
                        disabled={isSending}
                    />
                </div>
            </div>
        </>
    );
}

export default function Checkout() {
    const router = useRouter();
    const { cartItemCount, isCartLoaded } = useCart();
    const t = useTranslations('checkout');
    // Sending an order empties the cart, and that must not lead back to the shop.
    const isOrderPlacedRef = useRef(false);

    useEffect(() => {
        if (isCartLoaded && cartItemCount === 0 && !isOrderPlacedRef.current) {
            router.replace('/prodaja');
        }
    }, [cartItemCount, isCartLoaded, router]);

    return (
        <>
            <SeoHead title={t('title')} description={t('description')} pathname="/porucivanje" noindex />
            <NavWrapper />
            <main
                role="main"
                className="ph-no-capture mx-auto mt-12 mb-24 grid min-h-screen max-w-267.25 grid-cols-2 content-start gap-16 px-[5%] max-[1069px]:gap-8 max-[900px]:mt-28 max-[769px]:grid-cols-1">
                {isCartLoaded && cartItemCount > 0 && (
                    <CheckoutForm
                        onOrderPlaced={() => {
                            isOrderPlacedRef.current = true;
                        }}
                    />
                )}
            </main>
            <Footer />
        </>
    );
}
