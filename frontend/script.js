/**
 * Client-Side Error Logger
 * Silently forwards all browser errors to error_logger (port 9000)
 * which appends them to /var/log/supervisor/client_errors.log
 * Agent reads that file directly — no API tool needed
 */

// Detect E2B URL format: https://PORT-sandbox-id.e2b.app
function getErrorLoggerURL() {
    const hostname = window.location.hostname;
    const protocol = window.location.protocol;
    
    // Check if we're on E2B (format: 3000-sandbox-id.e2b.app)
    if (hostname.match(/^\d+-[a-z0-9]+\.e2b\.app$/)) {
        // Replace port prefix: 3000-xxx.e2b.app -> 9000-xxx.e2b.app
        const newHostname = hostname.replace(/^\d+/, '9000');
        return `${protocol}//${newHostname}`;
    }
    
    // Fallback for localhost or other environments
    return `${protocol}//${hostname.split(':')[0]}:9000`;
}

const ERROR_ENDPOINT = getErrorLoggerURL();

function postToLogger(payload) {
    fetch(ERROR_ENDPOINT, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(payload)
    }).catch(() => {}); // Always silent — never interrupt the page
}

// ── Runtime JS errors ──────────────────────────────────────────
window.addEventListener("error", function (event) {
    postToLogger({
        type:      "error",
        message:   event.message   || "Unknown error",
        source:    event.filename  || "unknown",
        line:      event.lineno    || 0,
        column:    event.colno     || 0,
        stack:     event.error?.stack || null,
        timestamp: new Date().toISOString(),
        url:       window.location.href
    });
});

// ── Unhandled Promise rejections ───────────────────────────────
window.addEventListener("unhandledrejection", function (event) {
    postToLogger({
        type:      "unhandledRejection",
        message:   event.reason ? String(event.reason) : "Promise rejected",
        stack:     event.reason?.stack || null,
        timestamp: new Date().toISOString(),
        url:       window.location.href
    });
});

// ── Page render confirmation ───────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {
    postToLogger({
        type:      "pageLoad",
        title:     document.title,
        timestamp: new Date().toISOString(),
        url:       window.location.href
    });
});

console.log('✨ Landing Page Template Loaded!');
console.log('📊 Error logging active → port 9000');
