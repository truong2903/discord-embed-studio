(function (global) {
  "use strict";

  const root = (global.EmbedStudio = global.EmbedStudio || {});

  const WEBHOOK_REGEX = /^https:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/api(?:\/v\d+)?\/webhooks\/(\d{17,20})\/([A-Za-z0-9_-]+)\/?$/;

  function isValidWebhookUrl(url) {
    if (!url || typeof url !== "string") return false;
    return WEBHOOK_REGEX.test(url.trim());
  }

  function normalizeWebhookBase(url) {
    return url.trim().replace(/\/+$/, "");
  }

  function flattenDiscordErrors(errorsObj, prefix) {
    const out = [];
    if (!errorsObj || typeof errorsObj !== "object") return out;
    for (const key of Object.keys(errorsObj)) {
      const val = errorsObj[key];
      const nextPath = prefix ? `${prefix}.${key}` : key;
      if (key === "_errors" && Array.isArray(val)) {
        val.forEach((err) => {
          out.push(`${prefix || "payload"}: ${err.message || err.code || "Invalid value"}`);
        });
      } else if (val && typeof val === "object") {
        out.push(...flattenDiscordErrors(val, nextPath));
      }
    }
    return out;
  }

  async function parseErrorResponse(res) {
    let data = null;
    try {
      data = await res.json();
    } catch (_) {
      data = null;
    }

    if (!data) {
      return {
        message: `HTTP ${res.status} ${res.statusText || "Request failed"}`,
        data: null
      };
    }

    const details = flattenDiscordErrors(data.errors, "");
    let message = data.message || `HTTP ${res.status}`;
    if (data.code) message = `[Code ${data.code}] ${message}`;
    if (details.length > 0) {
      message += " — " + details.slice(0, 3).join("; ");
    }

    // Helpful hint when components fail on standard channel webhooks
    if (res.status === 400 && JSON.stringify(data).toLowerCase().includes("component")) {
      message += " (Tip: Standard channel webhooks only support Link buttons or require an application-owned webhook. Uncheck 'Include components' to send embeds only.)";
    }

    return { message, data };
  }

  async function sendWebhook(webhookUrl, payload, opts) {
    const options = opts || {};
    if (!isValidWebhookUrl(webhookUrl)) {
      return {
        ok: false,
        status: 0,
        error: "Invalid Discord Webhook URL format."
      };
    }

    const base = normalizeWebhookBase(webhookUrl);
    const threadId = options.threadId ? options.threadId.trim() : "";
    const messageId = options.messageId ? options.messageId.trim() : "";

    const params = new URLSearchParams();
    let method = "POST";
    let targetUrl = base;

    if (messageId) {
      method = "PATCH";
      targetUrl = `${base}/messages/${encodeURIComponent(messageId)}`;
    } else {
      params.set("wait", "true");
    }

    if (threadId) {
      params.set("thread_id", threadId);
    }

    const qs = params.toString();
    if (qs) targetUrl += `?${qs}`;

    try {
      const res = await fetch(targetUrl, {
        method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errInfo = await parseErrorResponse(res);
        return {
          ok: false,
          status: res.status,
          data: errInfo.data,
          error: errInfo.message
        };
      }

      let data = null;
      if (res.status !== 204) {
        data = await res.json().catch(() => null);
      }

      return {
        ok: true,
        status: res.status,
        messageId: (data && data.id) || messageId || "",
        data,
        error: null
      };
    } catch (err) {
      return {
        ok: false,
        status: 0,
        error: err && err.message ? err.message : "Network error while contacting Discord."
      };
    }
  }

  async function fetchWebhookMessage(webhookUrl, messageId, threadId) {
    if (!isValidWebhookUrl(webhookUrl)) {
      return { ok: false, error: "Invalid Discord Webhook URL format." };
    }
    if (!messageId || !messageId.trim()) {
      return { ok: false, error: "Please enter a Message ID to load." };
    }

    const base = normalizeWebhookBase(webhookUrl);
    let targetUrl = `${base}/messages/${encodeURIComponent(messageId.trim())}`;
    if (threadId && threadId.trim()) {
      targetUrl += `?thread_id=${encodeURIComponent(threadId.trim())}`;
    }

    try {
      const res = await fetch(targetUrl, { method: "GET" });
      if (!res.ok) {
        const errInfo = await parseErrorResponse(res);
        return { ok: false, status: res.status, error: errInfo.message };
      }
      const data = await res.json();
      return { ok: true, status: res.status, data };
    } catch (err) {
      return {
        ok: false,
        status: 0,
        error: err && err.message ? err.message : "Network error while fetching message."
      };
    }
  }

  root.isValidWebhookUrl = isValidWebhookUrl;
  root.sendWebhook = sendWebhook;
  root.fetchWebhookMessage = fetchWebhookMessage;
})(window);
