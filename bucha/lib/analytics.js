import { useSyncExternalStore } from 'react';

// Visitor statistics with PostHog. Without a project token nothing loads and no cookie notice is shown.
const TOKEN = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com';
const CHOICE_KEY = 'analyticsChoice';
const CHOICES = ['accepted', 'declined'];
// These pages hold customers' names, addresses and phone numbers, so they are never recorded.
const PRIVATE_PAGES = /\/(porucivanje|hvala)(\/|\?|#|$)/;

export const isAnalyticsEnabled = Boolean(TOKEN);

const listeners = new Set();
let isNoticeReopened = false;
let clientPromise = null;

function notify() {
    listeners.forEach((listener) => listener());
}

function subscribe(listener) {
    listeners.add(listener);

    return () => listeners.delete(listener);
}

function readChoice() {
    try {
        const choice = localStorage.getItem(CHOICE_KEY);

        return CHOICES.includes(choice) ? choice : 'pending';
    } catch {
        return 'pending';
    }
}

// The address of a thank-you page contains the order number, which is enough to open the customer's details.
function hideOrderNumbers(value) {
    if (typeof value === 'string') {
        return value.replace(/\/hvala\/[^/?#"'\s]+/g, '/hvala/porudzbina');
    }
    if (Array.isArray(value)) {
        return value.map(hideOrderNumbers);
    }
    if (value && Object.getPrototypeOf(value) === Object.prototype) {
        return Object.fromEntries(
            Object.entries(value).map(([key, item]) => [hideOrderNumbers(key), hideOrderNumbers(item)]),
        );
    }

    return value;
}

function cleanEvent(event) {
    if (!event) {
        return event;
    }

    // Recordings are already packed at this point. They never include the pages that show an order.
    const { $snapshot_data: snapshotData, ...properties } = event.properties || {};

    return {
        ...event,
        properties: { ...hideOrderNumbers(properties), ...(snapshotData ? { $snapshot_data: snapshotData } : {}) },
        ...(event.$set ? { $set: hideOrderNumbers(event.$set) } : {}),
        ...(event.$set_once ? { $set_once: hideOrderNumbers(event.$set_once) } : {}),
    };
}

function applyChoice(posthog) {
    const choice = readChoice();
    const status = posthog.get_explicit_consent_status();

    if (choice === 'accepted' && status !== 'granted') {
        posthog.opt_in_capturing({ captureEventName: false });
    } else if (choice === 'declined' && status !== 'denied') {
        posthog.opt_out_capturing();
    }
}

function loadClient() {
    clientPromise ??= import('posthog-js').then(({ default: posthog }) => {
        posthog.init(TOKEN, {
            api_host: HOST,
            defaults: '2026-08-30',
            cookieless_mode: 'on_reject',
            autocapture: { url_ignorelist: [PRIVATE_PAGES] },
            capture_dead_clicks: false,
            disable_surveys: true,
            advanced_disable_feature_flags: true,
            disable_session_recording: PRIVATE_PAGES.test(window.location.pathname),
            session_recording: {
                maskAllInputs: true,
                maskCapturedNetworkRequestFn: (request) =>
                    /\/hvala\/|\/api\/order/.test(request.name || '') ? null : request,
            },
            before_send: cleanEvent,
        });
        applyChoice(posthog);

        return posthog;
    });

    return clientPromise;
}

// Nothing is loaded or sent before the visitor answers the cookie notice.
async function withClient(action) {
    if (!isAnalyticsEnabled || readChoice() === 'pending') {
        return;
    }

    try {
        action(await loadClient());
    } catch (error) {
        // Statistics must never get in the way of shopping, for example when an ad blocker stops them.
        clientPromise = null;
        console.warn('Visitor statistics are not available', error);
    }
}

export function startAnalytics() {
    return withClient(applyChoice);
}

export function saveAnalyticsChoice(choice) {
    try {
        localStorage.setItem(CHOICE_KEY, choice);
    } catch {
        // Without storage the notice only closes, and nothing is measured.
    }

    isNoticeReopened = false;
    notify();

    return startAnalytics();
}

export function reopenCookieNotice() {
    isNoticeReopened = true;
    notify();
}

export function useIsCookieNoticeOpen() {
    return useSyncExternalStore(
        subscribe,
        () => isAnalyticsEnabled && (isNoticeReopened || readChoice() === 'pending'),
        () => false,
    );
}

export function pauseRecordingOnPrivatePages(url) {
    if (PRIVATE_PAGES.test(url)) {
        return withClient((posthog) => posthog.stopSessionRecording());
    }
}

export function resumeRecordingOnPublicPages(url) {
    if (!PRIVATE_PAGES.test(url)) {
        return withClient((posthog) => posthog.startSessionRecording());
    }
}

// Never pass names, contact details, notes or order numbers here.
export function track(event, properties) {
    return withClient((posthog) => posthog.capture(event, properties));
}
