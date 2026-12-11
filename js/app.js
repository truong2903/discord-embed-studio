(function (global) {
  "use strict";

  const root = (global.EmbedStudio = global.EmbedStudio || {});

  const DISCORD_SWATCHES = [
    "#5865f2",
    "#57f287",
    "#fee75c",
    "#eb459e",
    "#ed4245",
    "#3b82f6",
    "#06b6d4",
    "#f59e0b",
    "#9b59b6",
    "#99aab5"
  ];

  const I18N = {
    en: {
      brandSub: "Zero-build Embed & Components Builder • Discord API v10",
      templates: "Templates",
      presets: "Presets & JSON",
      share: "Share Link",
      reset: "Reset",
      tabEditor: "Editor",
      tabPreview: "Preview",
      tabCode: "Code",
      webhookTitle: "Webhook Sender",
      webhookUrl: "Webhook URL",
      threadId: "Thread ID (Optional)",
      messageId: "Message ID (Optional, for Edit)",
      loadMsg: "Load",
      includeComp: "Include components in webhook (requires app-owned webhook for non-Link buttons)",
      sendWebhook: "Send to Discord",
      editWebhook: "Update Message",
      sending: "Sending...",
      msgProfileTitle: "Message & Bot Profile",
      botName: "Bot Username",
      avatarUrl: "Avatar URL",
      contentLabel: "Message Content",
      embedsTitle: "Embeds",
      addEmbed: "Add Embed",
      componentsTitle: "Interactive Components",
      addButtonRow: "Add Button Row",
      addSelectRow: "Add Select Menu",
      previewTitle: "Live Discord Preview",
      codeTitle: "Code Export",
      copy: "Copy",
      copied: "Copied!",
      download: "Download",
      limitsLabel: "Embed Characters",
      desktop: "Desktop",
      mobile: "Mobile",
      colorLabel: "Embed Color",
      authorSection: "Author",
      authorName: "Author Name",
      authorUrl: "Author URL",
      authorIcon: "Author Icon URL",
      titleLabel: "Embed Title",
      titleUrl: "Title URL",
      descLabel: "Description",
      imagesSection: "Images",
      thumbUrl: "Thumbnail URL (Small Right)",
      imageUrl: "Main Image URL (Banner)",
      footerSection: "Footer & Timestamp",
      footerText: "Footer Text",
      footerIcon: "Footer Icon URL",
      enableTimestamp: "Include Timestamp",
      nowBtn: "Now",
      fieldsSection: "Fields",
      addField: "Add Field",
      fieldName: "Field Name",
      fieldValue: "Field Value",
      inline: "Inline",
      styleLabel: "Style",
      btnLabel: "Label",
      emojiLabel: "Emoji",
      customId: "Custom ID",
      linkUrl: "Target URL",
      disabled: "Disabled",
      addButton: "Add Button",
      placeholder: "Placeholder",
      minVal: "Min Values",
      maxVal: "Max Values",
      optionsSection: "Select Options",
      addOption: "Add Option",
      optValue: "Value",
      optDesc: "Description",
      noEmbeds: "No embeds yet. Click 'Add Embed' above.",
      noRows: "No interactive components yet. Add a Button Row or Select Menu.",
      modalTemplates: "Starter Templates",
      modalPresets: "Saved Presets & JSON Import",
      savePresetBtn: "Save Preset",
      presetPlaceholder: "Preset name (e.g. Welcome v2)...",
      importJsonLabel: "Import Discord API JSON or Studio JSON",
      importJsonBtn: "Import JSON",
      exportFileBtn: "Export .json File",
      noPresets: "No saved presets yet.",
      showBtn: "Show",
      hideBtn: "Hide",
      webhookPrivacyNote: "Webhook URL stays only in memory and is never saved or sent anywhere except Discord.",
      toastClickedBtn: "Simulated click",
      toastSelectedOpt: "Selected option"
    },
    vi: {
      brandSub: "Trình thiết kế Embed & Components • Chuẩn Discord API v10",
      templates: "Mẫu Có Sẵn",
      presets: "Lưu & Nhập JSON",
      share: "Chia Sẻ Link",
      reset: "Đặt Lại",
      tabEditor: "Chỉnh Sửa",
      tabPreview: "Xem Trước",
      tabCode: "Xuất Code",
      webhookTitle: "Gửi Qua Webhook",
      webhookUrl: "Đường dẫn Webhook URL",
      threadId: "Thread ID (Tùy chọn)",
      messageId: "Message ID (Tùy chọn để sửa tin nhắn)",
      loadMsg: "Tải",
      includeComp: "Gửi kèm Components (Nút bấm thường yêu cầu Webhook do Bot/App tạo)",
      sendWebhook: "Gửi Lên Discord",
      editWebhook: "Cập Nhật Tin Nhắn",
      sending: "Đang gửi...",
      msgProfileTitle: "Tin Nhắn & Hồ Sơ Bot",
      botName: "Tên Hiển Thị Bot",
      avatarUrl: "Link Avatar Bot",
      contentLabel: "Nội Dung Tin Nhắn",
      embedsTitle: "Danh Sách Embed",
      addEmbed: "Thêm Embed",
      componentsTitle: "Thành Phần Tương Tác",
      addButtonRow: "Thêm Hàng Nút",
      addSelectRow: "Thêm Menu Chọn",
      previewTitle: "Xem Trước Giao Diện Discord",
      codeTitle: "Xuất Mã Nguồn",
      copy: "Sao Chép",
      copied: "Đã Chép!",
      download: "Tải File",
      limitsLabel: "Tổng Ký Tự Embed",
      desktop: "Máy Tính",
      mobile: "Điện Thoại",
      colorLabel: "Màu Viền Embed",
      authorSection: "Tác Giả (Author)",
      authorName: "Tên Tác Giả",
      authorUrl: "Link Tác Giả",
      authorIcon: "Icon Tác Giả",
      titleLabel: "Tiêu Đề Embed",
      titleUrl: "Link Tiêu Đề",
      descLabel: "Nội Dung Mô Tả",
      imagesSection: "Hình Ảnh",
      thumbUrl: "Ảnh Thu Nhỏ (Góc Phải)",
      imageUrl: "Ảnh Lớn (Banner)",
      footerSection: "Chân Trang & Thời Gian",
      footerText: "Chữ Chân Trang",
      footerIcon: "Icon Chân Trang",
      enableTimestamp: "Hiện Thời Gian",
      nowBtn: "Hiện Tại",
      fieldsSection: "Các Trường (Fields)",
      addField: "Thêm Field",
      fieldName: "Tên Field",
      fieldValue: "Giá Trị Field",
      inline: "Cùng Hàng (Inline)",
      styleLabel: "Kiểu Nút",
      btnLabel: "Nhãn Nút",
      emojiLabel: "Emoji",
      customId: "Custom ID",
      linkUrl: "Link Đích",
      disabled: "Vô Hiệu Hóa",
      addButton: "Thêm Nút",
      placeholder: "Chữ Gợi Ý (Placeholder)",
      minVal: "Chọn Tối Thiểu",
      maxVal: "Chọn Tối Đa",
      optionsSection: "Các Lựa Chọn Menu",
      addOption: "Thêm Lựa Chọn",
      optValue: "Giá Trị (Value)",
      optDesc: "Mô Tả Ngắn",
      noEmbeds: "Chưa có Embed nào. Bấm 'Thêm Embed' ở trên.",
      noRows: "Chưa có Component nào. Hãy thêm Hàng Nút hoặc Menu Chọn.",
      modalTemplates: "Thư Viện Mẫu Có Sẵn",
      modalPresets: "Quản Lý Preset & Nhập JSON",
      savePresetBtn: "Lưu Preset",
      presetPlaceholder: "Tên preset (vd: Chào mừng v2)...",
      importJsonLabel: "Dán JSON Discord API hoặc Studio JSON để nhập vào trình sửa",
      importJsonBtn: "Nhập JSON",
      exportFileBtn: "Xuất File .json",
      noPresets: "Chưa có preset nào được lưu.",
      showBtn: "Hiện",
      hideBtn: "Ẩn",
      webhookPrivacyNote: "Webhook URL chỉ lưu tạm trong bộ nhớ trình duyệt và chỉ gửi trực tiếp tới Discord.",
      toastClickedBtn: "Đã bấm thử nút",
      toastSelectedOpt: "Đã chọn mục"
    }
  };

  let state = null;
  let settings = root.loadSettings();
  let activeCodeTab = "json";
  let webhookUrl = "";
  let webhookMasked = true;
  let threadId = "";
  let messageId = "";
  let collapsedSections = { webhook: false, message: false, embeds: false, components: false };
  let collapsedEmbeds = {};
  let saveTimer = null;
  let lastFocusedTextarea = null;

  function t(key) {
    const dict = I18N[settings.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  function showToast(msg, type) {
    const stack = document.getElementById("toastStack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast " + (type || "");
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function scheduleDraftSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      root.saveDraft(state);
    }, 250);
  }

  function esc(val) {
    return root.escapeHtml(val);
  }

  function formatNowLocal() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function insertMarkdownWrap(textarea, before, after, placeholder) {
    if (!textarea) return;
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    const selected = textarea.value.slice(start, end) || placeholder;
    const next = textarea.value.slice(0, start) + before + selected + after + textarea.value.slice(end);
    textarea.value = next;
    textarea.focus();
    const cursorPos = start + before.length + selected.length;
    textarea.setSelectionRange(start + before.length, cursorPos);
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
  }

  // Lightweight safe syntax highlighter (always HTML-escapes first)
  function highlightCode(code, lang) {
    const escaped = esc(code);
    if (lang === "json") {
      return escaped.replace(
        /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
        (match) => {
          if (/^"/.test(match)) {
            if (/:$/.test(match)) return `<span class="tok-key">${match}</span>`;
            return `<span class="tok-str">${match}</span>`;
          }
          if (/true|false|null/.test(match)) return `<span class="tok-bool">${match}</span>`;
          return `<span class="tok-num">${match}</span>`;
        }
      );
    }
    if (lang === "py" || lang === "js") {
      const tokenPattern =
        lang === "py"
          ? /(&quot;(?:\\.|[^&])*?&quot;|&#39;(?:\\.|[^&])*?&#39;)|\b(import|from|class|def|async|await|return|True|False|None|self|super)\b/g
          : /(&quot;(?:\\.|[^&])*?&quot;|&#39;(?:\\.|[^&])*?&#39;)|\b(const|let|await|new|require|true|false|null)\b/g;
      return escaped.replace(tokenPattern, (match, strTok, kwTok) => {
        if (strTok) return `<span class="tok-str">${strTok}</span>`;
        if (kwTok) return `<span class="tok-kw">${kwTok}</span>`;
        return match;
      });
    }
    return escaped;
  }

  function renderHeaderText() {
    document.getElementById("brandSub").textContent = t("brandSub");
    document.getElementById("btnTemplatesLabel").textContent = t("templates");
    document.getElementById("btnPresetsLabel").textContent = t("presets");
    document.getElementById("btnShareLabel").textContent = t("share");
    document.getElementById("btnResetLabel").textContent = t("reset");
    document.getElementById("mobTabEditor").textContent = t("tabEditor");
    document.getElementById("mobTabPreview").textContent = t("tabPreview");
    document.getElementById("mobTabCode").textContent = t("tabCode");
    document.getElementById("previewTitleText").textContent = t("previewTitle");
    document.getElementById("codeTitleText").textContent = t("codeTitle");
    document.getElementById("btnCopyLabel").textContent = t("copy");
    document.getElementById("btnDownloadLabel").textContent = t("download");
    document.getElementById("btnWidthDesktop").textContent = t("desktop");
    document.getElementById("btnWidthMobile").textContent = t("mobile");

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.langBtn === settings.lang);
    });
  }

  function renderLimits() {
    const res = root.validateState(state);
    const labelEl = document.getElementById("limitLabel");
    const countEl = document.getElementById("limitCount");
    const barEl = document.getElementById("limitBar");
    const listEl = document.getElementById("validationList");

    labelEl.textContent = `${t("limitsLabel")} • ${res.embedCount}/10 Embeds`;
    countEl.textContent = `${res.totalEmbedChars} / ${root.LIMITS.EMBED_TOTAL_MAX}`;

    const pct = Math.min(100, Math.round((res.totalEmbedChars / root.LIMITS.EMBED_TOTAL_MAX) * 100));
    barEl.style.width = pct + "%";
    barEl.className = "limit-bar-fill" + (res.errors.length > 0 ? " err" : pct > 80 ? " warn" : "");

    const items = [];
    res.errors.forEach((e) => items.push(`<div class="validation-item err">${esc(e)}</div>`));
    res.warnings.forEach((w) => items.push(`<div class="validation-item warn">${esc(w)}</div>`));
    listEl.innerHTML = items.join("");
  }

  function getActiveCodeOutput() {
    if (activeCodeTab === "py") return { text: root.exportDiscordPy(state), filename: "discord_message.py" };
    if (activeCodeTab === "js") return { text: root.exportDiscordJs(state), filename: "discord_message.js" };
    if (activeCodeTab === "curl") {
      return {
        text: root.exportCurl(state, webhookUrl, settings.includeComponents),
        filename: "send_webhook.sh"
      };
    }
    return {
      text: root.exportJSON(state, settings.includeComponents),
      filename: "discord-payload.json"
    };
  }

  function renderCode() {
    const pre = document.getElementById("codePre");
    const { text } = getActiveCodeOutput();
    pre.innerHTML = highlightCode(text, activeCodeTab);
    document.querySelectorAll("[data-code-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.codeTab === activeCodeTab);
    });
  }

  function computeFieldGridSpans(fields) {
    const spans = new Array(fields.length).fill(12);
    let i = 0;
    while (i < fields.length) {
      if (!fields[i].inline) {
        spans[i] = 12;
        i++;
        continue;
      }
      // Group contiguous inline fields in chunks of up to 3
      let runEnd = i;
      while (runEnd < fields.length && fields[runEnd].inline) {
        runEnd++;
      }
      let cursor = i;
      while (cursor < runEnd) {
        const chunkLen = Math.min(3, runEnd - cursor);
        const span = chunkLen === 1 ? 12 : chunkLen === 2 ? 6 : 4;
        for (let k = 0; k < chunkLen; k++) {
          spans[cursor + k] = span;
        }
        cursor += chunkLen;
      }
      i = runEnd;
    }
    return spans;
  }

  function renderPreview() {
    const canvas = document.getElementById("discordCanvas");
    const viewport = document.getElementById("discordViewport");
    canvas.className = `discord-canvas discord-theme-${settings.theme}`;
    viewport.classList.toggle("mobile-width", Boolean(settings.mobilePreview));

    document.querySelectorAll("[data-dc-theme]").forEach((b) => {
      b.classList.toggle("active", b.dataset.dcTheme === settings.theme);
    });
    document.getElementById("btnWidthDesktop").classList.toggle("active", !settings.mobilePreview);
    document.getElementById("btnWidthMobile").classList.toggle("active", Boolean(settings.mobilePreview));

    const avatarSrc = root.isSafeUrl(state.avatarUrl)
      ? esc(state.avatarUrl.trim())
      : "https://cdn.discordapp.com/embed/avatars/0.png";
    const username = esc((state.username && state.username.trim()) || "Studio Bot");
    const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const contentHtml = state.content && state.content.trim()
      ? `<div class="dc-content dc-md">${root.renderDiscordMarkdown(state.content, { allowHeadings: true })}</div>`
      : "";

    const embedsHtml = (state.embeds || [])
      .map((em) => {
        const hasAny =
          em.title ||
          em.description ||
          (em.author && em.author.name) ||
          (em.footer && em.footer.text) ||
          em.thumbnail ||
          em.image ||
          (em.fields && em.fields.length > 0);
        if (!hasAny) return "";

        const borderColor = /^#[0-9a-fA-F]{6}$/.test(em.color || "") ? em.color : "#5865f2";

        let authorHtml = "";
        if (em.author && (em.author.name || em.author.icon_url)) {
          const aIcon = root.isSafeUrl(em.author.icon_url)
            ? `<img src="${esc(em.author.icon_url.trim())}" alt="">`
            : "";
          const aName = esc(em.author.name || "");
          const aText = root.isSafeUrl(em.author.url)
            ? `<a href="${esc(em.author.url.trim())}" target="_blank" rel="noopener noreferrer">${aName}</a>`
            : aName;
          authorHtml = `<div class="dc-embed-author">${aIcon}<span>${aText}</span></div>`;
        }

        let titleHtml = "";
        if (em.title && em.title.trim()) {
          const safeTitle = esc(em.title);
          titleHtml = root.isSafeUrl(em.url)
            ? `<div class="dc-embed-title"><a href="${esc(em.url.trim())}" target="_blank" rel="noopener noreferrer">${safeTitle}</a></div>`
            : `<div class="dc-embed-title">${safeTitle}</div>`;
        }

        const descHtml =
          em.description && em.description.trim()
            ? `<div class="dc-embed-desc dc-md">${root.renderDiscordMarkdown(em.description, { allowHeadings: true })}</div>`
            : "";

        let fieldsHtml = "";
        const validFields = (em.fields || []).filter((f) => (f.name && f.name.trim()) || (f.value && f.value.trim()));
        if (validFields.length > 0) {
          const spans = computeFieldGridSpans(validFields);
          const fItems = validFields.map((f, idx) => {
            return `
              <div class="dc-field" style="grid-column: span ${spans[idx]} / span ${spans[idx]};">
                <div class="dc-field-name dc-md">${root.renderDiscordMarkdown(f.name || "\u200b", { allowHeadings: false })}</div>
                <div class="dc-field-value dc-md">${root.renderDiscordMarkdown(f.value || "\u200b", { allowHeadings: false })}</div>
              </div>`;
          });
          fieldsHtml = `<div class="dc-embed-fields">${fItems.join("")}</div>`;
        }

        const thumbHtml = root.isSafeUrl(em.thumbnail)
          ? `<img class="dc-embed-thumbnail" src="${esc(em.thumbnail.trim())}" alt="thumbnail">`
          : "";

        const imageHtml = root.isSafeUrl(em.image)
          ? `<div class="dc-embed-image-wrap"><img class="dc-embed-image" src="${esc(em.image.trim())}" alt="embed image"></div>`
          : "";

        let footerHtml = "";
        const footerText = em.footer && em.footer.text ? esc(em.footer.text) : "";
        const footerIcon = em.footer && root.isSafeUrl(em.footer.icon_url)
          ? `<img src="${esc(em.footer.icon_url.trim())}" alt="">`
          : "";
        let tsText = "";
        if (em.timestampEnabled) {
          const dt = em.timestampValue ? new Date(em.timestampValue) : new Date();
          tsText = Number.isNaN(dt.getTime())
            ? "Today at " + nowTime
            : dt.toLocaleString([], { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" });
        }
        if (footerText || footerIcon || tsText) {
          const combined = [footerText, tsText].filter(Boolean).join(" • ");
          footerHtml = `<div class="dc-embed-footer">${footerIcon}<span>${combined}</span></div>`;
        }

        return `
          <div class="dc-embed" style="border-left-color: ${borderColor};">
            <div class="dc-embed-inner">
              <div class="dc-embed-body">
                ${authorHtml}
                ${titleHtml}
                ${descHtml}
                ${fieldsHtml}
                ${imageHtml}
                ${footerHtml}
              </div>
              ${thumbHtml}
            </div>
          </div>`;
      })
      .filter(Boolean)
      .join("");

    const componentsHtml = (state.components || [])
      .map((row, rIdx) => {
        if (row.kind === "select") {
          const sel = row.select || {};
          const opts = Array.isArray(sel.options) ? sel.options : [];
          const placeholder = esc(sel.placeholder || "Make a selection");
          const optsHtml = opts
            .map(
              (o) => `
              <button type="button" class="dc-select-option" data-preview-option="${esc(o.label || o.value)}">
                ${o.emoji ? `<span>${esc(o.emoji)}</span>` : ""}
                <span class="dc-select-option-text">
                  <span class="dc-select-option-label">${esc(o.label || "Option")}</span>
                  ${o.description ? `<span class="dc-select-option-desc">${esc(o.description)}</span>` : ""}
                </span>
              </button>`
            )
            .join("");

          return `
            <div class="dc-action-row">
              <div class="dc-select-wrap" data-preview-select="${rIdx}">
                <button type="button" class="dc-select-trigger" ${sel.disabled ? "disabled" : ""}>
                  <span class="dc-select-label">${placeholder}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div class="dc-select-menu">${optsHtml}</div>
              </div>
            </div>`;
        }

        const btns = (row.buttons || [])
          .map((b) => {
            const style = Number(b.style) || 1;
            const emojiSpan = b.emoji ? `<span>${esc(b.emoji)}</span>` : "";
            const labelSpan = b.label ? `<span>${esc(b.label)}</span>` : "";
            if (style === 5) {
              const href = root.isSafeUrl(b.url) ? esc(b.url.trim()) : "#";
              const disCls = b.disabled ? " disabled" : "";
              return `
                <a class="dc-btn dc-btn-5${disCls}" href="${href}" target="_blank" rel="noopener noreferrer">
                  ${emojiSpan}${labelSpan}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>`;
            }
            return `
              <button type="button" class="dc-btn dc-btn-${style}" data-preview-btn="${esc(b.custom_id || b.label || "button")}" ${b.disabled ? "disabled" : ""}>
                ${emojiSpan}${labelSpan}
              </button>`;
          })
          .join("");

        return btns ? `<div class="dc-action-row">${btns}</div>` : "";
      })
      .filter(Boolean)
      .join("");

    const isEmpty = !contentHtml && !embedsHtml && !componentsHtml;

    canvas.innerHTML = `
      <div class="dc-message">
        <img class="dc-avatar" src="${avatarSrc}" alt="Bot Avatar" onerror="this.src='https://cdn.discordapp.com/embed/avatars/0.png'">
        <div class="dc-message-main">
          <div class="dc-header">
            <span class="dc-username">${username}</span>
            <span class="dc-app-tag">
              <svg viewBox="0 0 16 16" fill="currentColor"><path d="M12.73 4.27a.75.75 0 0 1 0 1.06l-5.5 5.5a.75.75 0 0 1-1.06 0l-2.5-2.5a.75.75 0 1 1 1.06-1.06L6.7 9.24l4.97-4.97a.75.75 0 0 1 1.06 0Z"/></svg>
              APP
            </span>
            <span class="dc-time">Today at ${esc(nowTime)}</span>
          </div>
          ${isEmpty ? '<div class="dc-empty-state">Nothing to preview yet — add message content, an embed, or a component.</div>' : ""}
          ${contentHtml}
          ${embedsHtml ? `<div class="dc-embeds">${embedsHtml}</div>` : ""}
          ${componentsHtml ? `<div class="dc-components">${componentsHtml}</div>` : ""}
        </div>
      </div>`;
  }

  function renderEditor() {
    const container = document.getElementById("editorPane");

    // 1. Webhook Card
    const webhookHtml = `
      <section class="card ${collapsedSections.webhook ? "is-collapsed" : ""}" data-section="webhook">
        <div class="card-header collapsible" data-toggle-section="webhook">
          <div class="card-title-group">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg>
            <span>${esc(t("webhookTitle"))}</span>
          </div>
          <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
        </div>
        <div class="card-body">
          <div class="field-col">
            <label class="field-label" for="webhookUrlInput">${esc(t("webhookUrl"))}</label>
            <div class="input-group">
              <input id="webhookUrlInput" class="input mono" type="${webhookMasked ? "password" : "text"}" value="${esc(webhookUrl)}" placeholder="https://discord.com/api/webhooks/..." autocomplete="off">
              <button type="button" class="btn btn-sm" id="btnToggleWebhookMask" title="Show/Hide">${esc(webhookMasked ? t("showBtn") : t("hideBtn"))}</button>
            </div>
          </div>
          <div class="field-grid">
            <div class="field-col">
              <label class="field-label" for="threadIdInput">${esc(t("threadId"))}</label>
              <input id="threadIdInput" class="input mono" type="text" value="${esc(threadId)}" placeholder="e.g. 123456789012345678">
            </div>
            <div class="field-col">
              <label class="field-label" for="messageIdInput">${esc(t("messageId"))}</label>
              <div class="input-group">
                <input id="messageIdInput" class="input mono" type="text" value="${esc(messageId)}" placeholder="Optional ID">
                <button type="button" class="btn btn-sm" id="btnLoadWebhookMsg">${esc(t("loadMsg"))}</button>
              </div>
            </div>
          </div>
          <label class="checkbox-row">
            <input type="checkbox" id="chkIncludeComponents" ${settings.includeComponents ? "checked" : ""}>
            <span>${esc(t("includeComp"))}</span>
          </label>
          <div class="pane-toolbar">
            <div class="hint-text" style="font-size:11px;">${esc(t("webhookPrivacyNote"))}</div>
            <button type="button" class="btn btn-green" id="btnSendWebhook">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg>
              <span>${esc(messageId.trim() ? t("editWebhook") : t("sendWebhook"))}</span>
            </button>
          </div>
          <div id="webhookStatus" class="webhook-status"></div>
        </div>
      </section>`;

    // 2. Message & Profile Card
    const contentLen = (state.content || "").length;
    const messageHtml = `
      <section class="card ${collapsedSections.message ? "is-collapsed" : ""}" data-section="message">
        <div class="card-header collapsible" data-toggle-section="message">
          <div class="card-title-group">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>${esc(t("msgProfileTitle"))}</span>
          </div>
          <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
        </div>
        <div class="card-body">
          <div class="field-grid">
            <div class="field-col">
              <label class="field-label" for="inputUsername">${esc(t("botName"))}</label>
              <input id="inputUsername" class="input" type="text" maxlength="80" value="${esc(state.username || "")}" placeholder="Studio Bot">
            </div>
            <div class="field-col">
              <label class="field-label" for="inputAvatarUrl">${esc(t("avatarUrl"))}</label>
              <input id="inputAvatarUrl" class="input mono" type="url" value="${esc(state.avatarUrl || "")}" placeholder="https://...">
            </div>
          </div>
          <div class="field-col">
            <div class="field-label-row">
              <label class="field-label" for="inputContent">${esc(t("contentLabel"))}</label>
              <span class="char-count ${contentLen > root.LIMITS.CONTENT_MAX ? "over" : ""}" id="countContent">${contentLen} / ${root.LIMITS.CONTENT_MAX}</span>
            </div>
            <div class="md-toolbar">
              <button type="button" class="md-btn" data-md-target="inputContent" data-md-wrap="**|bold">B</button>
              <button type="button" class="md-btn" data-md-target="inputContent" data-md-wrap="*|italic">I</button>
              <button type="button" class="md-btn" data-md-target="inputContent" data-md-wrap="__|underline">U</button>
              <button type="button" class="md-btn" data-md-target="inputContent" data-md-wrap="\`|code">Code</button>
              <button type="button" class="md-btn" data-md-target="inputContent" data-md-wrap="|||spoiler">Spoiler</button>
              <button type="button" class="md-btn" data-md-timestamp="inputContent">+Timestamp</button>
            </div>
            <textarea id="inputContent" class="textarea" placeholder="Optional message text above embeds...">${esc(state.content || "")}</textarea>
          </div>
        </div>
      </section>`;

    // 3. Embeds Card
    const embedsListHtml =
      state.embeds.length === 0
        ? `<p class="hint-text">${esc(t("noEmbeds"))}</p>`
        : state.embeds
            .map((em, idx) => {
              const isCol = Boolean(collapsedEmbeds[idx]);
              const eColor = /^#[0-9a-fA-F]{6}$/.test(em.color || "") ? em.color : "#5865f2";
              const descLen = (em.description || "").length;
              const titleLen = (em.title || "").length;

              const swatchesHtml = DISCORD_SWATCHES.map(
                (hex) =>
                  `<button type="button" class="swatch ${eColor.toLowerCase() === hex ? "active" : ""}" style="background:${hex};" data-embed-swatch="${idx}" data-color="${hex}" aria-label="Color ${hex}"></button>`
              ).join("");

              const fieldsHtml = (em.fields || [])
                .map((f, fIdx) => {
                  return `
                    <div class="field-item">
                      <div class="item-toolbar">
                        <span class="field-label">Field #${fIdx + 1}</span>
                        <div class="sub-card-actions">
                          <label class="checkbox-row" style="font-size:12px;">
                            <input type="checkbox" data-field-prop="inline" data-e="${idx}" data-f="${fIdx}" ${f.inline ? "checked" : ""}>
                            <span>${esc(t("inline"))}</span>
                          </label>
                          <button type="button" class="btn btn-sm btn-icon" data-move-field="${idx}:${fIdx}:-1" ${fIdx === 0 ? "disabled" : ""} title="Up">↑</button>
                          <button type="button" class="btn btn-sm btn-icon" data-move-field="${idx}:${fIdx}:1" ${fIdx === em.fields.length - 1 ? "disabled" : ""} title="Down">↓</button>
                          <button type="button" class="btn btn-sm btn-danger btn-icon" data-del-field="${idx}:${fIdx}" title="Remove">×</button>
                        </div>
                      </div>
                      <div class="field-grid">
                        <div class="field-col">
                          <input class="input" type="text" placeholder="${esc(t("fieldName"))}" value="${esc(f.name || "")}" data-field-prop="name" data-e="${idx}" data-f="${fIdx}">
                        </div>
                        <div class="field-col">
                          <textarea class="textarea" style="min-height:46px;" placeholder="${esc(t("fieldValue"))}" data-field-prop="value" data-e="${idx}" data-f="${fIdx}">${esc(f.value || "")}</textarea>
                        </div>
                      </div>
                    </div>`;
                })
                .join("");

              return `
                <div class="sub-card ${isCol ? "is-collapsed" : ""}">
                  <div class="sub-card-header">
                    <div class="sub-card-title" data-toggle-embed="${idx}">
                      <span class="embed-color-dot" style="background:${eColor};"></span>
                      <span>Embed #${idx + 1}${em.title ? " — " + esc(em.title.slice(0, 28)) : ""}</span>
                    </div>
                    <div class="sub-card-actions">
                      <button type="button" class="btn btn-sm btn-icon" data-move-embed="${idx}:-1" ${idx === 0 ? "disabled" : ""} title="Move Up">↑</button>
                      <button type="button" class="btn btn-sm btn-icon" data-move-embed="${idx}:1" ${idx === state.embeds.length - 1 ? "disabled" : ""} title="Move Down">↓</button>
                      <button type="button" class="btn btn-sm" data-dup-embed="${idx}" title="Duplicate">Dup</button>
                      <button type="button" class="btn btn-sm btn-danger btn-icon" data-del-embed="${idx}" title="Delete">×</button>
                    </div>
                  </div>
                  <div class="sub-card-body">
                    <div class="field-col">
                      <span class="field-label">${esc(t("colorLabel"))}</span>
                      <div class="color-row">
                        <input type="color" class="color-native" value="${eColor}" data-embed-color="${idx}">
                        <input type="text" class="input mono" style="width:94px;" value="${eColor}" data-embed-hex="${idx}" maxlength="7">
                        <div class="swatch-list">${swatchesHtml}</div>
                      </div>
                    </div>

                    <div class="section-divider"><span class="section-subtitle">${esc(t("authorSection"))}</span></div>
                    <div class="field-grid-3">
                      <div class="field-col">
                        <input class="input" type="text" placeholder="${esc(t("authorName"))}" value="${esc((em.author && em.author.name) || "")}" data-embed-nested="author.name" data-e="${idx}">
                      </div>
                      <div class="field-col">
                        <input class="input mono" type="url" placeholder="${esc(t("authorUrl"))}" value="${esc((em.author && em.author.url) || "")}" data-embed-nested="author.url" data-e="${idx}">
                      </div>
                      <div class="field-col">
                        <input class="input mono" type="url" placeholder="${esc(t("authorIcon"))}" value="${esc((em.author && em.author.icon_url) || "")}" data-embed-nested="author.icon_url" data-e="${idx}">
                      </div>
                    </div>

                    <div class="field-grid">
                      <div class="field-col">
                        <div class="field-label-row">
                          <span class="field-label">${esc(t("titleLabel"))}</span>
                          <span class="char-count ${titleLen > root.LIMITS.TITLE_MAX ? "over" : ""}" id="countTitle_${idx}">${titleLen}/256</span>
                        </div>
                        <input class="input" type="text" value="${esc(em.title || "")}" data-embed-prop="title" data-e="${idx}" placeholder="Embed title...">
                      </div>
                      <div class="field-col">
                        <span class="field-label">${esc(t("titleUrl"))}</span>
                        <input class="input mono" type="url" value="${esc(em.url || "")}" data-embed-prop="url" data-e="${idx}" placeholder="https://...">
                      </div>
                    </div>

                    <div class="field-col">
                      <div class="field-label-row">
                        <span class="field-label">${esc(t("descLabel"))}</span>
                        <span class="char-count ${descLen > root.LIMITS.DESCRIPTION_MAX ? "over" : ""}" id="countDesc_${idx}">${descLen}/4096</span>
                      </div>
                      <div class="md-toolbar">
                        <button type="button" class="md-btn" data-md-target="embedDesc_${idx}" data-md-wrap="**|bold">B</button>
                        <button type="button" class="md-btn" data-md-target="embedDesc_${idx}" data-md-wrap="*|italic">I</button>
                        <button type="button" class="md-btn" data-md-target="embedDesc_${idx}" data-md-wrap="\`|code">Code</button>
                        <button type="button" class="md-btn" data-md-target="embedDesc_${idx}" data-md-wrap="[label](https://discord.com)|">Link</button>
                        <button type="button" class="md-btn" data-md-target="embedDesc_${idx}" data-md-wrap="|||spoiler">Spoiler</button>
                        <button type="button" class="md-btn" data-md-timestamp="embedDesc_${idx}">+Timestamp</button>
                      </div>
                      <textarea id="embedDesc_${idx}" class="textarea" data-embed-prop="description" data-e="${idx}" placeholder="Markdown description...">${esc(em.description || "")}</textarea>
                    </div>

                    <div class="section-divider">
                      <span class="section-subtitle">${esc(t("fieldsSection"))} (${(em.fields || []).length}/25)</span>
                      <button type="button" class="btn btn-sm" data-add-field="${idx}" ${(em.fields || []).length >= 25 ? "disabled" : ""}>+ ${esc(t("addField"))}</button>
                    </div>
                    ${fieldsHtml}

                    <div class="section-divider"><span class="section-subtitle">${esc(t("imagesSection"))}</span></div>
                    <div class="field-grid">
                      <div class="field-col">
                        <label class="field-label">${esc(t("thumbUrl"))}</label>
                        <input class="input mono" type="url" value="${esc(em.thumbnail || "")}" data-embed-prop="thumbnail" data-e="${idx}" placeholder="https://...">
                      </div>
                      <div class="field-col">
                        <label class="field-label">${esc(t("imageUrl"))}</label>
                        <input class="input mono" type="url" value="${esc(em.image || "")}" data-embed-prop="image" data-e="${idx}" placeholder="https://...">
                      </div>
                    </div>

                    <div class="section-divider"><span class="section-subtitle">${esc(t("footerSection"))}</span></div>
                    <div class="field-grid">
                      <div class="field-col">
                        <input class="input" type="text" placeholder="${esc(t("footerText"))}" value="${esc((em.footer && em.footer.text) || "")}" data-embed-nested="footer.text" data-e="${idx}">
                      </div>
                      <div class="field-col">
                        <input class="input mono" type="url" placeholder="${esc(t("footerIcon"))}" value="${esc((em.footer && em.footer.icon_url) || "")}" data-embed-nested="footer.icon_url" data-e="${idx}">
                      </div>
                    </div>
                    <div class="color-row">
                      <label class="checkbox-row">
                        <input type="checkbox" data-embed-prop="timestampEnabled" data-e="${idx}" ${em.timestampEnabled ? "checked" : ""}>
                        <span>${esc(t("enableTimestamp"))}</span>
                      </label>
                      <input type="datetime-local" class="input mono" style="width:auto;" value="${esc(em.timestampValue || "")}" data-embed-prop="timestampValue" data-e="${idx}" ${em.timestampEnabled ? "" : "disabled"}>
                      <button type="button" class="btn btn-sm" data-set-now="${idx}">${esc(t("nowBtn"))}</button>
                    </div>
                  </div>
                </div>`;
            })
            .join("");

    const embedsCardHtml = `
      <section class="card ${collapsedSections.embeds ? "is-collapsed" : ""}" data-section="embeds">
        <div class="card-header collapsible" data-toggle-section="embeds">
          <div class="card-title-group">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/></svg>
            <span>${esc(t("embedsTitle"))}</span>
            <span class="badge-pill">${state.embeds.length}/10</span>
          </div>
          <div class="sub-card-actions">
            <button type="button" class="btn btn-primary btn-sm" id="btnAddEmbed" ${state.embeds.length >= 10 ? "disabled" : ""}>+ ${esc(t("addEmbed"))}</button>
            <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>
        <div class="card-body">${embedsListHtml}</div>
      </section>`;

    // 4. Interactive Components Card
    const rowsHtml =
      state.components.length === 0
        ? `<p class="hint-text">${esc(t("noRows"))}</p>`
        : state.components
            .map((row, rIdx) => {
              if (row.kind === "select") {
                const sel = row.select || {};
                const optsHtml = (sel.options || [])
                  .map(
                    (o, oIdx) => `
                    <div class="field-item">
                      <div class="item-toolbar">
                        <span class="field-label">Option #${oIdx + 1}</span>
                        <button type="button" class="btn btn-sm btn-danger btn-icon" data-del-option="${rIdx}:${oIdx}" ${(sel.options || []).length <= 1 ? "disabled" : ""}>×</button>
                      </div>
                      <div class="field-grid-3">
                        <input class="input" type="text" placeholder="Label" value="${esc(o.label || "")}" data-opt-prop="label" data-r="${rIdx}" data-o="${oIdx}">
                        <input class="input mono" type="text" placeholder="${esc(t("optValue"))}" value="${esc(o.value || "")}" data-opt-prop="value" data-r="${rIdx}" data-o="${oIdx}">
                        <input class="input" type="text" placeholder="Emoji (✨)" value="${esc(o.emoji || "")}" data-opt-prop="emoji" data-r="${rIdx}" data-o="${oIdx}">
                      </div>
                      <input class="input" type="text" placeholder="${esc(t("optDesc"))}" value="${esc(o.description || "")}" data-opt-prop="description" data-r="${rIdx}" data-o="${oIdx}">
                    </div>`
                  )
                  .join("");

                return `
                  <div class="sub-card">
                    <div class="sub-card-header">
                      <div class="sub-card-title">Row #${rIdx + 1} — Select Menu</div>
                      <div class="sub-card-actions">
                        <button type="button" class="btn btn-sm btn-icon" data-move-row="${rIdx}:-1" ${rIdx === 0 ? "disabled" : ""}>↑</button>
                        <button type="button" class="btn btn-sm btn-icon" data-move-row="${rIdx}:1" ${rIdx === state.components.length - 1 ? "disabled" : ""}>↓</button>
                        <button type="button" class="btn btn-sm btn-danger btn-icon" data-del-row="${rIdx}">×</button>
                      </div>
                    </div>
                    <div class="sub-card-body">
                      <div class="field-grid">
                        <div class="field-col">
                          <label class="field-label">${esc(t("placeholder"))}</label>
                          <input class="input" type="text" value="${esc(sel.placeholder || "")}" data-sel-prop="placeholder" data-r="${rIdx}">
                        </div>
                        <div class="field-col">
                          <label class="field-label">${esc(t("customId"))}</label>
                          <input class="input mono" type="text" value="${esc(sel.custom_id || "")}" data-sel-prop="custom_id" data-r="${rIdx}">
                        </div>
                      </div>
                      <div class="field-grid-3">
                        <div class="field-col">
                          <label class="field-label">${esc(t("minVal"))}</label>
                          <input class="input mono" type="number" min="0" max="25" value="${sel.min_values ?? 1}" data-sel-prop="min_values" data-r="${rIdx}">
                        </div>
                        <div class="field-col">
                          <label class="field-label">${esc(t("maxVal"))}</label>
                          <input class="input mono" type="number" min="1" max="25" value="${sel.max_values ?? 1}" data-sel-prop="max_values" data-r="${rIdx}">
                        </div>
                        <div class="field-col" style="justify-content:flex-end;">
                          <label class="checkbox-row">
                            <input type="checkbox" data-sel-prop="disabled" data-r="${rIdx}" ${sel.disabled ? "checked" : ""}>
                            <span>${esc(t("disabled"))}</span>
                          </label>
                        </div>
                      </div>
                      <div class="section-divider">
                        <span class="section-subtitle">${esc(t("optionsSection"))} (${(sel.options || []).length}/25)</span>
                        <button type="button" class="btn btn-sm" data-add-option="${rIdx}" ${(sel.options || []).length >= 25 ? "disabled" : ""}>+ ${esc(t("addOption"))}</button>
                      </div>
                      ${optsHtml}
                    </div>
                  </div>`;
              }

              const btnsHtml = (row.buttons || [])
                .map((b, bIdx) => {
                  const isLink = Number(b.style) === 5;
                  return `
                    <div class="field-item">
                      <div class="item-toolbar">
                        <span class="field-label">Button #${bIdx + 1}</span>
                        <div class="sub-card-actions">
                          <label class="checkbox-row" style="font-size:12px;">
                            <input type="checkbox" data-btn-prop="disabled" data-r="${rIdx}" data-b="${bIdx}" ${b.disabled ? "checked" : ""}>
                            <span>${esc(t("disabled"))}</span>
                          </label>
                          <button type="button" class="btn btn-sm btn-danger btn-icon" data-del-btn="${rIdx}:${bIdx}">×</button>
                        </div>
                      </div>
                      <div class="field-grid-3">
                        <select class="select" data-btn-prop="style" data-r="${rIdx}" data-b="${bIdx}">
                          <option value="1" ${Number(b.style) === 1 ? "selected" : ""}>Primary (Blurple)</option>
                          <option value="2" ${Number(b.style) === 2 ? "selected" : ""}>Secondary (Gray)</option>
                          <option value="3" ${Number(b.style) === 3 ? "selected" : ""}>Success (Green)</option>
                          <option value="4" ${Number(b.style) === 4 ? "selected" : ""}>Danger (Red)</option>
                          <option value="5" ${Number(b.style) === 5 ? "selected" : ""}>Link (URL)</option>
                        </select>
                        <input class="input" type="text" placeholder="${esc(t("btnLabel"))}" value="${esc(b.label || "")}" data-btn-prop="label" data-r="${rIdx}" data-b="${bIdx}">
                        <input class="input" type="text" placeholder="${esc(t("emojiLabel"))} (🚀)" value="${esc(b.emoji || "")}" data-btn-prop="emoji" data-r="${rIdx}" data-b="${bIdx}">
                      </div>
                      <div class="field-col">
                        <input class="input mono" type="text" placeholder="${esc(isLink ? t("linkUrl") : t("customId"))}" value="${esc(isLink ? b.url || "" : b.custom_id || "")}" data-btn-prop="${isLink ? "url" : "custom_id"}" data-r="${rIdx}" data-b="${bIdx}">
                      </div>
                    </div>`;
                })
                .join("");

              return `
                <div class="sub-card">
                  <div class="sub-card-header">
                    <div class="sub-card-title">Row #${rIdx + 1} — Buttons (${(row.buttons || []).length}/5)</div>
                    <div class="sub-card-actions">
                      <button type="button" class="btn btn-sm" data-add-btn="${rIdx}" ${(row.buttons || []).length >= 5 ? "disabled" : ""}>+ ${esc(t("addButton"))}</button>
                      <button type="button" class="btn btn-sm btn-icon" data-move-row="${rIdx}:-1" ${rIdx === 0 ? "disabled" : ""}>↑</button>
                      <button type="button" class="btn btn-sm btn-icon" data-move-row="${rIdx}:1" ${rIdx === state.components.length - 1 ? "disabled" : ""}>↓</button>
                      <button type="button" class="btn btn-sm btn-danger btn-icon" data-del-row="${rIdx}">×</button>
                    </div>
                  </div>
                  <div class="sub-card-body">${btnsHtml}</div>
                </div>`;
            })
            .join("");

    const componentsCardHtml = `
      <section class="card ${collapsedSections.components ? "is-collapsed" : ""}" data-section="components">
        <div class="card-header collapsible" data-toggle-section="components">
          <div class="card-title-group">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="8" height="5" x="3" y="6" rx="1"/><rect width="8" height="5" x="13" y="6" rx="1"/><rect width="18" height="5" x="3" y="14" rx="1"/></svg>
            <span>${esc(t("componentsTitle"))}</span>
            <span class="badge-pill">${state.components.length}/5</span>
          </div>
          <div class="sub-card-actions">
            <button type="button" class="btn btn-sm" id="btnAddBtnRow" ${state.components.length >= 5 ? "disabled" : ""}>+ ${esc(t("addButtonRow"))}</button>
            <button type="button" class="btn btn-sm" id="btnAddSelectRow" ${state.components.length >= 5 ? "disabled" : ""}>+ ${esc(t("addSelectRow"))}</button>
            <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>
        <div class="card-body">${rowsHtml}</div>
      </section>`;

    container.innerHTML = webhookHtml + messageHtml + embedsCardHtml + componentsCardHtml;
  }

  function renderAll() {
    renderHeaderText();
    renderEditor();
    renderPreview();
    renderLimits();
    renderCode();
  }

  function refreshOutputsOnly() {
    renderPreview();
    renderLimits();
    renderCode();
    scheduleDraftSave();
  }

  function openTemplatesModal() {
    const modal = document.getElementById("templatesModal");
    const grid = document.getElementById("templatesGrid");
    document.getElementById("templatesModalTitle").textContent = t("modalTemplates");

    grid.innerHTML = root.TEMPLATES.map(
      (tpl) => `
      <button type="button" class="template-card" data-load-template="${esc(tpl.id)}">
        <span class="template-tag">${esc(tpl.tag)}</span>
        <span class="template-name">${esc(tpl.name)}</span>
        <span class="template-desc">${esc(tpl.description)}</span>
      </button>`
    ).join("");

    modal.classList.add("open");
  }

  function openPresetsModal() {
    const modal = document.getElementById("presetsModal");
    document.getElementById("presetsModalTitle").textContent = t("modalPresets");
    document.getElementById("presetNameInput").placeholder = t("presetPlaceholder");
    document.getElementById("btnSavePreset").textContent = t("savePresetBtn");
    document.getElementById("importJsonLabel").textContent = t("importJsonLabel");
    document.getElementById("btnImportJson").textContent = t("importJsonBtn");
    document.getElementById("btnExportFile").textContent = t("exportFileBtn");

    renderPresetsList();
    modal.classList.add("open");
  }

  function renderPresetsList() {
    const listEl = document.getElementById("presetsList");
    const presets = root.getPresets();
    if (presets.length === 0) {
      listEl.innerHTML = `<p class="hint-text">${esc(t("noPresets"))}</p>`;
      return;
    }
    listEl.innerHTML = presets
      .map(
        (p) => `
        <div class="preset-row">
          <div class="preset-meta">
            <div class="preset-name">${esc(p.name)}</div>
            <div class="preset-date">${new Date(p.updatedAt).toLocaleString()}</div>
          </div>
          <div class="sub-card-actions">
            <button type="button" class="btn btn-sm btn-primary" data-load-preset="${esc(p.id)}">Load</button>
            <button type="button" class="btn btn-sm btn-danger" data-del-preset="${esc(p.id)}">Delete</button>
          </div>
        </div>`
      )
      .join("");
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.remove("open"));
  }

  function setWebhookStatus(ok, msg) {
    const el = document.getElementById("webhookStatus");
    if (!el) return;
    el.className = "webhook-status visible " + (ok ? "ok" : "err");
    el.textContent = msg;
  }

  function bindGlobalEvents() {
    // Header buttons
    document.getElementById("btnTemplates").addEventListener("click", openTemplatesModal);
    document.getElementById("btnPresets").addEventListener("click", openPresetsModal);

    document.getElementById("btnShare").addEventListener("click", async () => {
      const res = root.encodeShareHash(state);
      if (!res.ok) {
        showToast(res.error, "warn");
        return;
      }
      window.history.replaceState(null, "", res.url);
      try {
        await navigator.clipboard.writeText(res.url);
        showToast("Share link copied to clipboard!", "ok");
      } catch (_) {
        showToast("Share URL updated in browser address bar.", "ok");
      }
    });

    document.getElementById("btnReset").addEventListener("click", () => {
      state = root.createDefaultState();
      root.saveDraft(state);
      renderAll();
      showToast("Reset to default template.", "ok");
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        settings.lang = btn.dataset.langBtn;
        root.saveSettings(settings);
        renderAll();
      });
    });

    // Mobile view switch
    document.querySelectorAll("[data-mobile-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.mobileTab;
        document.body.setAttribute("data-mobile-view", view);
        document.querySelectorAll("[data-mobile-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    // Preview controls
    document.querySelectorAll("[data-dc-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        settings.theme = btn.dataset.dcTheme;
        root.saveSettings(settings);
        renderPreview();
      });
    });

    document.getElementById("btnWidthDesktop").addEventListener("click", () => {
      settings.mobilePreview = false;
      root.saveSettings(settings);
      renderPreview();
    });

    document.getElementById("btnWidthMobile").addEventListener("click", () => {
      settings.mobilePreview = true;
      root.saveSettings(settings);
      renderPreview();
    });

    // Code Inspector tabs & actions
    document.querySelectorAll("[data-code-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCodeTab = btn.dataset.codeTab;
        renderCode();
      });
    });

    document.getElementById("btnCopyCode").addEventListener("click", async () => {
      const { text } = getActiveCodeOutput();
      try {
        await navigator.clipboard.writeText(text);
        const lbl = document.getElementById("btnCopyLabel");
        lbl.textContent = t("copied");
        showToast("Code copied to clipboard!", "ok");
        setTimeout(() => {
          lbl.textContent = t("copy");
        }, 1500);
      } catch (_) {
        showToast("Clipboard permission blocked. Select and copy manually.", "warn");
      }
    });

    document.getElementById("btnDownloadCode").addEventListener("click", () => {
      const { text, filename } = getActiveCodeOutput();
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
      URL.revokeObjectURL(a.href);
    });

    // Preview interaction delegation (spoilers, buttons, select menus)
    document.getElementById("discordCanvas").addEventListener("click", (e) => {
      const spoiler = e.target.closest(".dc-spoiler");
      if (spoiler) {
        spoiler.classList.toggle("revealed");
        return;
      }

      const previewBtn = e.target.closest("[data-preview-btn]");
      if (previewBtn && !previewBtn.disabled) {
        showToast(`${t("toastClickedBtn")}: custom_id="${previewBtn.dataset.previewBtn}"`, "ok");
        return;
      }

      const trigger = e.target.closest(".dc-select-trigger");
      if (trigger && !trigger.disabled) {
        const wrap = trigger.closest(".dc-select-wrap");
        wrap.classList.toggle("open");
        return;
      }

      const opt = e.target.closest("[data-preview-option]");
      if (opt) {
        const wrap = opt.closest(".dc-select-wrap");
        const label = opt.dataset.previewOption;
        const lblEl = wrap.querySelector(".dc-select-label");
        const triggerEl = wrap.querySelector(".dc-select-trigger");
        if (lblEl) lblEl.textContent = label;
        if (triggerEl) triggerEl.classList.add("has-value");
        wrap.classList.remove("open");
        showToast(`${t("toastSelectedOpt")}: "${label}"`, "ok");
      }
    });

    // Editor Pane delegated input handling (NO full re-render on input!)
    const editorPane = document.getElementById("editorPane");

    editorPane.addEventListener("input", (e) => {
      const el = e.target;

      if (el.id === "webhookUrlInput") {
        webhookUrl = el.value;
        if (activeCodeTab === "curl") renderCode();
        return;
      }
      if (el.id === "threadIdInput") {
        threadId = el.value;
        return;
      }
      if (el.id === "messageIdInput") {
        messageId = el.value;
        const sendBtn = document.querySelector("#btnSendWebhook span");
        if (sendBtn) sendBtn.textContent = messageId.trim() ? t("editWebhook") : t("sendWebhook");
        return;
      }
      if (el.id === "inputUsername") {
        state.username = el.value;
        refreshOutputsOnly();
        return;
      }
      if (el.id === "inputAvatarUrl") {
        state.avatarUrl = el.value;
        refreshOutputsOnly();
        return;
      }
      if (el.id === "inputContent") {
        state.content = el.value;
        const cnt = document.getElementById("countContent");
        if (cnt) {
          cnt.textContent = `${el.value.length} / ${root.LIMITS.CONTENT_MAX}`;
          cnt.classList.toggle("over", el.value.length > root.LIMITS.CONTENT_MAX);
        }
        refreshOutputsOnly();
        return;
      }

      // Embed top-level props
      if (el.dataset.embedProp !== undefined) {
        const idx = Number(el.dataset.e);
        const prop = el.dataset.embedProp;
        const embed = state.embeds[idx];
        if (!embed) return;
        embed[prop] = el.type === "checkbox" ? el.checked : el.value;

        if (prop === "title") {
          const c = document.getElementById(`countTitle_${idx}`);
          if (c) {
            c.textContent = `${el.value.length}/256`;
            c.classList.toggle("over", el.value.length > root.LIMITS.TITLE_MAX);
          }
        }
        if (prop === "description") {
          const c = document.getElementById(`countDesc_${idx}`);
          if (c) {
            c.textContent = `${el.value.length}/4096`;
            c.classList.toggle("over", el.value.length > root.LIMITS.DESCRIPTION_MAX);
          }
        }
        if (prop === "timestampEnabled") {
          const dtInput = el.closest(".color-row").querySelector('input[type="datetime-local"]');
          if (dtInput) dtInput.disabled = !el.checked;
        }
        refreshOutputsOnly();
        return;
      }

      // Embed color native picker or hex text
      if (el.dataset.embedColor !== undefined || el.dataset.embedHex !== undefined) {
        const idx = Number(el.dataset.embedColor ?? el.dataset.embedHex);
        const embed = state.embeds[idx];
        if (!embed) return;
        let val = el.value.trim();
        if (!val.startsWith("#")) val = "#" + val;
        embed.color = val;

        const row = el.closest(".color-row");
        if (/^#[0-9a-fA-F]{6}$/.test(val)) {
          const native = row.querySelector(`[data-embed-color="${idx}"]`);
          const hexInput = row.querySelector(`[data-embed-hex="${idx}"]`);
          if (native && el !== native) native.value = val;
          if (hexInput && el !== hexInput) hexInput.value = val;
          const dot = el.closest(".sub-card").querySelector(".embed-color-dot");
          if (dot) dot.style.background = val;
          row.querySelectorAll(".swatch").forEach((s) => s.classList.toggle("active", s.dataset.color === val.toLowerCase()));
        }
        refreshOutputsOnly();
        return;
      }

      // Embed nested props (author.name, footer.text, etc.)
      if (el.dataset.embedNested !== undefined) {
        const idx = Number(el.dataset.e);
        const [group, key] = el.dataset.embedNested.split(".");
        const embed = state.embeds[idx];
        if (!embed) return;
        embed[group] = embed[group] || {};
        embed[group][key] = el.value;
        refreshOutputsOnly();
        return;
      }

      // Embed fields
      if (el.dataset.fieldProp !== undefined) {
        const eIdx = Number(el.dataset.e);
        const fIdx = Number(el.dataset.f);
        const prop = el.dataset.fieldProp;
        const field = state.embeds[eIdx] && state.embeds[eIdx].fields[fIdx];
        if (!field) return;
        field[prop] = el.type === "checkbox" ? el.checked : el.value;
        refreshOutputsOnly();
        return;
      }

      // Buttons
      if (el.dataset.btnProp !== undefined) {
        const rIdx = Number(el.dataset.r);
        const bIdx = Number(el.dataset.b);
        const prop = el.dataset.btnProp;
        const btn = state.components[rIdx] && state.components[rIdx].buttons[bIdx];
        if (!btn) return;
        if (prop === "style") {
          const prevIsLink = Number(btn.style) === 5;
          btn.style = Number(el.value);
          const nextIsLink = btn.style === 5;
          if (prevIsLink !== nextIsLink) {
            renderEditor();
          }
        } else {
          btn[prop] = el.type === "checkbox" ? el.checked : el.value;
        }
        refreshOutputsOnly();
        return;
      }

      // Select Menu props
      if (el.dataset.selProp !== undefined) {
        const rIdx = Number(el.dataset.r);
        const prop = el.dataset.selProp;
        const sel = state.components[rIdx] && state.components[rIdx].select;
        if (!sel) return;
        if (el.type === "checkbox") sel[prop] = el.checked;
        else if (el.type === "number") sel[prop] = Math.max(0, Number(el.value) || 0);
        else sel[prop] = el.value;
        refreshOutputsOnly();
        return;
      }

      // Select Options
      if (el.dataset.optProp !== undefined) {
        const rIdx = Number(el.dataset.r);
        const oIdx = Number(el.dataset.o);
        const prop = el.dataset.optProp;
        const opt =
          state.components[rIdx] &&
          state.components[rIdx].select &&
          state.components[rIdx].select.options[oIdx];
        if (!opt) return;
        opt[prop] = el.value;
        refreshOutputsOnly();
      }
    });

    // Editor Pane delegated click handling (structural changes)
    editorPane.addEventListener("click", async (e) => {
      const btn = e.target.closest("button, [data-toggle-section], [data-toggle-embed]");
      if (!btn) return;

      if (btn.id === "chkIncludeComponents") return;

      if (btn.id === "btnToggleWebhookMask") {
        webhookMasked = !webhookMasked;
        const inp = document.getElementById("webhookUrlInput");
        if (inp) inp.type = webhookMasked ? "password" : "text";
        btn.textContent = webhookMasked ? t("showBtn") : t("hideBtn");
        return;
      }

      if (btn.id === "btnSendWebhook") {
        const check = root.validateState(state);
        if (!check.valid) {
          setWebhookStatus(false, check.errors[0]);
          showToast("Fix validation errors before sending.", "err");
          return;
        }
        const payload = root.buildDiscordPayload(state, {
          includeComponents: settings.includeComponents
        });
        btn.disabled = true;
        const origHtml = btn.innerHTML;
        btn.textContent = t("sending");
        const res = await root.sendWebhook(webhookUrl, payload, { threadId, messageId });
        btn.disabled = false;
        btn.innerHTML = origHtml;

        if (res.ok) {
          if (res.messageId) {
            messageId = res.messageId;
            const msgInp = document.getElementById("messageIdInput");
            if (msgInp) msgInp.value = res.messageId;
          }
          setWebhookStatus(true, `Success (HTTP ${res.status})${res.messageId ? " • Message ID: " + res.messageId : ""}`);
          showToast("Message delivered to Discord!", "ok");
        } else {
          setWebhookStatus(false, res.error || "Failed to send webhook.");
          showToast("Webhook error — see details.", "err");
        }
        return;
      }

      if (btn.id === "btnLoadWebhookMsg") {
        btn.disabled = true;
        const res = await root.fetchWebhookMessage(webhookUrl, messageId, threadId);
        btn.disabled = false;
        if (!res.ok) {
          setWebhookStatus(false, res.error || "Could not load message.");
          showToast("Failed to load message.", "err");
          return;
        }
        const normalized = root.normalizeImportedData(res.data);
        if (normalized) {
          state = normalized;
          renderAll();
          setWebhookStatus(true, `Loaded Message ID ${messageId} into editor.`);
          showToast("Loaded existing Discord message!", "ok");
        }
        return;
      }

      // Markdown toolbar helpers
      if (btn.dataset.mdWrap) {
        const target = document.getElementById(btn.dataset.mdTarget);
        const [token, placeholder] = btn.dataset.mdWrap.split("|");
        if (token === "[label](https://discord.com)") {
          insertMarkdownWrap(target, "[", "](https://discord.com)", "click here");
        } else {
          insertMarkdownWrap(target, token, token, placeholder || "text");
        }
        return;
      }

      if (btn.dataset.mdTimestamp) {
        const target = document.getElementById(btn.dataset.mdTimestamp);
        const unix = Math.floor(Date.now() / 1000) + 3600;
        insertMarkdownWrap(target, `<t:${unix}:R>`, "", "");
        return;
      }

      // Add Embed
      if (btn.id === "btnAddEmbed") {
        e.stopPropagation();
        if (state.embeds.length < root.LIMITS.EMBEDS_MAX) {
          state.embeds.push(root.createEmptyEmbed());
          collapsedSections.embeds = false;
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      // Add Component Rows
      if (btn.id === "btnAddBtnRow") {
        e.stopPropagation();
        if (state.components.length < root.LIMITS.ACTION_ROWS_MAX) {
          state.components.push(root.createDefaultRow("buttons"));
          collapsedSections.components = false;
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      if (btn.id === "btnAddSelectRow") {
        e.stopPropagation();
        if (state.components.length < root.LIMITS.ACTION_ROWS_MAX) {
          state.components.push(root.createDefaultRow("select"));
          collapsedSections.components = false;
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      // Accordion toggles
      if (btn.dataset.toggleSection) {
        const sec = btn.dataset.toggleSection;
        collapsedSections[sec] = !collapsedSections[sec];
        btn.closest(".card").classList.toggle("is-collapsed", collapsedSections[sec]);
        return;
      }

      if (btn.dataset.toggleEmbed !== undefined) {
        const idx = btn.dataset.toggleEmbed;
        collapsedEmbeds[idx] = !collapsedEmbeds[idx];
        btn.closest(".sub-card").classList.toggle("is-collapsed", collapsedEmbeds[idx]);
        return;
      }

      // Swatch click
      if (btn.dataset.embedSwatch !== undefined) {
        const idx = Number(btn.dataset.embedSwatch);
        const color = btn.dataset.color;
        if (state.embeds[idx]) {
          state.embeds[idx].color = color;
          renderEditor();
          refreshOutputsOnly();
        }
        return;
      }

      // Set timestamp Now
      if (btn.dataset.setNow !== undefined) {
        const idx = Number(btn.dataset.setNow);
        if (state.embeds[idx]) {
          state.embeds[idx].timestampEnabled = true;
          state.embeds[idx].timestampValue = formatNowLocal();
          renderEditor();
          refreshOutputsOnly();
        }
        return;
      }

      // Embed structural actions
      if (btn.dataset.moveEmbed) {
        const [idxStr, dirStr] = btn.dataset.moveEmbed.split(":");
        const idx = Number(idxStr);
        const next = idx + Number(dirStr);
        if (next >= 0 && next < state.embeds.length) {
          const item = state.embeds.splice(idx, 1)[0];
          state.embeds.splice(next, 0, item);
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      if (btn.dataset.dupEmbed !== undefined) {
        const idx = Number(btn.dataset.dupEmbed);
        if (state.embeds.length < root.LIMITS.EMBEDS_MAX && state.embeds[idx]) {
          state.embeds.splice(idx + 1, 0, root.deepClone(state.embeds[idx]));
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      if (btn.dataset.delEmbed !== undefined) {
        const idx = Number(btn.dataset.delEmbed);
        state.embeds.splice(idx, 1);
        root.saveDraft(state);
        renderAll();
        return;
      }

      // Field structural actions
      if (btn.dataset.addField !== undefined) {
        const idx = Number(btn.dataset.addField);
        const em = state.embeds[idx];
        if (em && em.fields.length < root.LIMITS.FIELDS_MAX) {
          em.fields.push(root.createEmptyField());
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      if (btn.dataset.moveField) {
        const [eStr, fStr, dStr] = btn.dataset.moveField.split(":");
        const em = state.embeds[Number(eStr)];
        const fIdx = Number(fStr);
        const next = fIdx + Number(dStr);
        if (em && next >= 0 && next < em.fields.length) {
          const item = em.fields.splice(fIdx, 1)[0];
          em.fields.splice(next, 0, item);
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      if (btn.dataset.delField) {
        const [eStr, fStr] = btn.dataset.delField.split(":");
        const em = state.embeds[Number(eStr)];
        if (em) {
          em.fields.splice(Number(fStr), 1);
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      // Component structural actions
      if (btn.dataset.moveRow) {
        const [rStr, dStr] = btn.dataset.moveRow.split(":");
        const rIdx = Number(rStr);
        const next = rIdx + Number(dStr);
        if (next >= 0 && next < state.components.length) {
          const item = state.components.splice(rIdx, 1)[0];
          state.components.splice(next, 0, item);
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      if (btn.dataset.delRow !== undefined) {
        state.components.splice(Number(btn.dataset.delRow), 1);
        root.saveDraft(state);
        renderAll();
        return;
      }

      if (btn.dataset.addBtn !== undefined) {
        const row = state.components[Number(btn.dataset.addBtn)];
        if (row && row.buttons.length < root.LIMITS.BUTTONS_PER_ROW_MAX) {
          row.buttons.push(root.createDefaultButton(row.buttons.length + 1));
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      if (btn.dataset.delBtn) {
        const [rStr, bStr] = btn.dataset.delBtn.split(":");
        const rIdx = Number(rStr);
        const row = state.components[rIdx];
        if (row) {
          row.buttons.splice(Number(bStr), 1);
          if (row.buttons.length === 0) state.components.splice(rIdx, 1);
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      if (btn.dataset.addOption !== undefined) {
        const row = state.components[Number(btn.dataset.addOption)];
        if (row && row.select && row.select.options.length < root.LIMITS.SELECT_OPTIONS_MAX) {
          const n = row.select.options.length + 1;
          row.select.options.push({
            label: "Option " + n,
            value: "opt_" + n,
            description: "",
            emoji: "",
            default: false
          });
          root.saveDraft(state);
          renderAll();
        }
        return;
      }

      if (btn.dataset.delOption) {
        const [rStr, oStr] = btn.dataset.delOption.split(":");
        const row = state.components[Number(rStr)];
        if (row && row.select && row.select.options.length > 1) {
          row.select.options.splice(Number(oStr), 1);
          root.saveDraft(state);
          renderAll();
        }
      }
    });

    editorPane.addEventListener("change", (e) => {
      if (e.target && e.target.id === "chkIncludeComponents") {
        settings.includeComponents = e.target.checked;
        root.saveSettings(settings);
        renderCode();
      }
    });

    // Modals events
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", closeAllModals);
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeAllModals();
      });
    });

    document.getElementById("templatesGrid").addEventListener("click", (e) => {
      const card = e.target.closest("[data-load-template]");
      if (!card) return;
      const tpl = root.TEMPLATES.find((x) => x.id === card.dataset.loadTemplate);
      if (tpl) {
        state = root.deepClone(tpl.state);
        collapsedEmbeds = {};
        root.saveDraft(state);
        renderAll();
        closeAllModals();
        showToast(`Loaded template: ${tpl.name}`, "ok");
      }
    });

    document.getElementById("btnSavePreset").addEventListener("click", () => {
      const inp = document.getElementById("presetNameInput");
      const entry = root.savePreset(inp.value || "Studio Preset", state);
      inp.value = "";
      renderPresetsList();
      showToast(`Saved preset "${entry.name}"`, "ok");
    });

    document.getElementById("presetsList").addEventListener("click", (e) => {
      const loadBtn = e.target.closest("[data-load-preset]");
      if (loadBtn) {
        const found = root.getPresets().find((p) => p.id === loadBtn.dataset.loadPreset);
        if (found) {
          state = root.deepClone(found.state);
          root.saveDraft(state);
          renderAll();
          closeAllModals();
          showToast(`Loaded preset "${found.name}"`, "ok");
        }
        return;
      }

      const delBtn = e.target.closest("[data-del-preset]");
      if (delBtn) {
        root.deletePreset(delBtn.dataset.delPreset);
        renderPresetsList();
        showToast("Preset deleted.", "ok");
      }
    });

    document.getElementById("btnImportJson").addEventListener("click", () => {
      const area = document.getElementById("importJsonInput");
      try {
        const parsed = JSON.parse(area.value);
        const normalized = root.normalizeImportedData(parsed);
        if (!normalized) throw new Error("Invalid structure");
        state = normalized;
        root.saveDraft(state);
        renderAll();
        area.value = "";
        closeAllModals();
        showToast("JSON imported into Studio!", "ok");
      } catch (_) {
        showToast("Invalid JSON format. Check brackets and quotes.", "err");
      }
    });

    document.getElementById("btnExportFile").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "embed-studio-project.json";
      a.click();
      URL.revokeObjectURL(a.href);
    });

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllModals();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        root.saveDraft(state);
        showToast("Draft saved locally!", "ok");
      }
    });
  }

  function init() {
    const shared = root.decodeShareHash();
    const draft = root.loadDraft();
    state = shared || draft || root.createDefaultState();

    document.body.setAttribute("data-mobile-view", "editor");
    bindGlobalEvents();
    renderAll();

    if (shared) {
      showToast("Loaded shared design from URL!", "ok");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})(window);
