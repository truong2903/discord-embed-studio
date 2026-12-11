(function (global) {
  "use strict";

  const root = (global.EmbedStudio = global.EmbedStudio || {});

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDiscordTimestamp(unixSec, style) {
    const ms = Number(unixSec) * 1000;
    if (!Number.isFinite(ms)) return "";
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) return "";

    switch (style) {
      case "t":
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      case "T":
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      case "d":
        return date.toLocaleDateString();
      case "D":
        return date.toLocaleDateString([], { year: "numeric", month: "long", day: "numeric" });
      case "F":
        return date.toLocaleString([], {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });
      case "R": {
        const diffSec = Math.round((ms - Date.now()) / 1000);
        const abs = Math.abs(diffSec);
        const rtf = typeof Intl !== "undefined" && Intl.RelativeTimeFormat
          ? new Intl.RelativeTimeFormat("en", { numeric: "auto" })
          : null;
        if (!rtf) return date.toLocaleString();
        if (abs < 60) return rtf.format(diffSec, "second");
        if (abs < 3600) return rtf.format(Math.round(diffSec / 60), "minute");
        if (abs < 86400) return rtf.format(Math.round(diffSec / 3600), "hour");
        return rtf.format(Math.round(diffSec / 86400), "day");
      }
      case "f":
      default:
        return date.toLocaleString([], {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });
    }
  }

  function isSafeRawUrl(rawEscapedUrl) {
    const decoded = rawEscapedUrl
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
    if (root.isSafeUrl) {
      return root.isSafeUrl(decoded);
    }
    return /^https?:\/\//i.test(decoded);
  }

  function formatInlineMarkdown(escapedText, placeholders) {
    let text = escapedText;

    // Masked links [label](url)
    text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (full, label, url) {
      if (!isSafeRawUrl(url)) return full;
      const idx = placeholders.length;
      placeholders.push(
        `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
      );
      return `\u0000PH${idx}\u0000`;
    });

    // Bare URLs
    text = text.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, function (full, prefix, url) {
      const idx = placeholders.length;
      placeholders.push(
        `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`
      );
      return `${prefix}\u0000PH${idx}\u0000`;
    });

    // Discord timestamps &lt;t:12345:R&gt;
    text = text.replace(/&lt;t:(-?\d+)(?::([tTdDfFR]))?&gt;/g, function (_, unix, style) {
      const formatted = formatDiscordTimestamp(unix, style || "f") || `t:${unix}`;
      return `<span class="dc-timestamp" title="Unix: ${unix}">${escapeHtml(formatted)}</span>`;
    });

    // Mentions
    text = text.replace(/&lt;@!?(\d+)&gt;/g, '<span class="dc-mention">@user</span>');
    text = text.replace(/&lt;@&amp;(\d+)&gt;/g, '<span class="dc-mention">@role</span>');
    text = text.replace(/&lt;#(\d+)&gt;/g, '<span class="dc-mention">#channel</span>');
    text = text.replace(/(^|\s)(@everyone|@here)\b/g, '$1<span class="dc-mention">$2</span>');

    // Spoilers
    text = text.replace(/\|\|(.+?)\|\|/g, '<span class="dc-spoiler" tabindex="0" role="button" title="Click to reveal spoiler">$1</span>');

    // Bold + Italic, Bold, Underline, Italic, Strikethrough
    text = text.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
    text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/__(.+?)__/g, "<u>$1</u>");
    text = text.replace(/~~(.+?)~~/g, "<del>$1</del>");
    text = text.replace(/(^|[^\w*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
    text = text.replace(/(^|[^\w_])_([^_\n]+)_(?!_)/g, "$1<em>$2</em>");

    return text;
  }

  function renderDiscordMarkdown(rawText, options) {
    if (!rawText) return "";
    const opts = options || {};
    const allowHeadings = opts.allowHeadings !== false;
    const placeholders = [];

    // 1. Escape raw HTML completely first
    let text = escapeHtml(rawText).replace(/\r\n/g, "\n");

    // 2. Extract fenced code blocks
    text = text.replace(/```([a-zA-Z0-9_+-]*)\n([\s\S]*?)```/g, function (_, lang, code) {
      const idx = placeholders.length;
      const cls = lang ? ` class="language-${lang}"` : "";
      placeholders.push(`<pre><code${cls}>${code.replace(/\n$/, "")}</code></pre>`);
      return `\u0000PH${idx}\u0000`;
    });

    // 3. Extract inline code
    text = text.replace(/`([^`\n]+)`/g, function (_, code) {
      const idx = placeholders.length;
      placeholders.push(`<code>${code}</code>`);
      return `\u0000PH${idx}\u0000`;
    });

    // 4. Line-level block parsing
    const lines = text.split("\n");
    const out = [];
    let inList = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Multi-line blockquote >>>
      if (line.startsWith("&gt;&gt;&gt; ")) {
        if (inList) {
          out.push("</ul>");
          inList = false;
        }
        const rest = lines.slice(i).join("\n").slice(13);
        out.push(`<blockquote>${formatInlineMarkdown(rest, placeholders).replace(/\n/g, "<br>")}</blockquote>`);
        break;
      }

      // Single-line blockquote >
      if (line.startsWith("&gt; ")) {
        if (inList) {
          out.push("</ul>");
          inList = false;
        }
        const quoteLines = [];
        while (i < lines.length && lines[i].startsWith("&gt; ")) {
          quoteLines.push(formatInlineMarkdown(lines[i].slice(5), placeholders));
          i++;
        }
        i--;
        out.push(`<blockquote>${quoteLines.join("<br>")}</blockquote>`);
        continue;
      }

      // Bullet list
      const listMatch = line.match(/^[-*]\s+(.*)$/);
      if (listMatch) {
        if (!inList) {
          out.push("<ul>");
          inList = true;
        }
        out.push(`<li>${formatInlineMarkdown(listMatch[1], placeholders)}</li>`);
        continue;
      }

      if (inList) {
        out.push("</ul>");
        inList = false;
      }

      // Headings & Subtext
      if (allowHeadings) {
        if (line.startsWith("### ")) {
          out.push(`<h3>${formatInlineMarkdown(line.slice(4), placeholders)}</h3>`);
          continue;
        }
        if (line.startsWith("## ")) {
          out.push(`<h2>${formatInlineMarkdown(line.slice(3), placeholders)}</h2>`);
          continue;
        }
        if (line.startsWith("# ")) {
          out.push(`<h1>${formatInlineMarkdown(line.slice(2), placeholders)}</h1>`);
          continue;
        }
        if (line.startsWith("-# ")) {
          out.push(`<span class="dc-subtext">${formatInlineMarkdown(line.slice(3), placeholders)}</span>`);
          continue;
        }
      }

      // Standalone code block placeholder avoids extra <br>
      if (/^\u0000PH\d+\u0000$/.test(line.trim())) {
        out.push(line.trim());
        continue;
      }

      out.push(formatInlineMarkdown(line, placeholders) + "<br>");
    }

    if (inList) out.push("</ul>");

    let html = out.join("").replace(/(<br>)+$/, "");

    // 5. Restore placeholders
    html = html.replace(/\u0000PH(\d+)\u0000/g, function (_, idx) {
      return placeholders[Number(idx)] || "";
    });

    return html;
  }

  root.escapeHtml = escapeHtml;
  root.formatDiscordTimestamp = formatDiscordTimestamp;
  root.renderDiscordMarkdown = renderDiscordMarkdown;
})(window);
