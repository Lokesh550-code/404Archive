const TRACKING_PARAMS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "fbclid",
    "gclid",
];
export const normalizeURL = (input) => {
    const url = new URL(input);
    url.protocol = url.protocol.toLowerCase();
    url.hostname = url.protocol.toLowerCase();
    if ((url.protocol === "https:" && url.port === "443") ||
        (url.protocol === "http:" && url.port === "80")) {
        url.port = "";
    }
    url.hash = "";
    for (const key of [...url.searchParams.keys()]) {
        if (TRACKING_PARAMS.includes(key)) {
            url.searchParams.delete(key);
        }
    }
    url.searchParams.sort();
    return String(url);
};
// TODO: Write documentation for URL normalizer
