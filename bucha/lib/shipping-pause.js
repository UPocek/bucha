import { useSyncExternalStore } from 'react';

// A period in which no orders are sent, for example over the holidays. Customers can still order.
// Until `resumesAt` every page shows a notice, and the thank-you page counts delivery from that day.
// The date is also written out in `shippingPause` in all three message files. Set to `null` for no pause.
export const shippingPause = {
    startsAt: '2026-12-25T00:00:00+01:00',
    resumesAt: '2027-01-04T00:00:00+01:00',
};

function isDuringPause(date) {
    return Boolean(
        shippingPause && date >= new Date(shippingPause.startsAt) && date < new Date(shippingPause.resumesAt),
    );
}

const subscribe = () => () => {};

export function useIsShippingPaused() {
    return useSyncExternalStore(
        subscribe,
        () => isDuringPause(new Date()),
        // The prepared pages contain the notice, and the browser takes it out once the pause is over.
        () => Boolean(shippingPause),
    );
}

// The day an order can leave: right away, or the first day after the pause.
export function getDispatchDate(orderDate) {
    return isDuringPause(orderDate) ? new Date(shippingPause.resumesAt) : orderDate;
}
