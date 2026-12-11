(function (global) {
  "use strict";

  const root = (global.EmbedStudio = global.EmbedStudio || {});

  const DRAFT_KEY = "embed_studio_draft_v1";
  const PRESETS_KEY = "embed_studio_presets_v1";
  const SETTINGS_KEY = "embed_studio_settings_v1";

  function safeParse(str, fallback) {
    try {
      return str ? JSON.parse(str) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveDraft(state) {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore quota errors
    }
  }

  function loadDraft() {
    try {
      return safeParse(localStorage.getItem(DRAFT_KEY), null);
    } catch (_) {
      return null;
    }
  }

  function loadSettings() {
    try {
      return safeParse(localStorage.getItem(SETTINGS_KEY), {
        lang: "en",
        theme: "dark",
        mobilePreview: false,
        includeComponents: false
      });
    } catch (_) {
      return { lang: "en", theme: "dark", mobilePreview: false, includeComponents: false };
    }
  }

  function saveSettings(settings) {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (_) {}
  }

  function getPresets() {
    try {
      const list = safeParse(localStorage.getItem(PRESETS_KEY), []);
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function savePreset(name, state) {
    const list = getPresets();
    const cleanName = (name || "Untitled Preset").trim().slice(0, 60);
    const existingIdx = list.findIndex((p) => p.name.toLowerCase() === cleanName.toLowerCase());
    const entry = {
      id: existingIdx >= 0 ? list[existingIdx].id : "preset_" + Date.now(),
      name: cleanName,
      updatedAt: new Date().toISOString(),
      state: root.deepClone(state)
    };
    if (existingIdx >= 0) {
      list[existingIdx] = entry;
    } else {
      list.unshift(entry);
    }
    localStorage.setItem(PRESETS_KEY, JSON.stringify(list));
    return entry;
  }

  function deletePreset(id) {
    const list = getPresets().filter((p) => p.id !== id);
    localStorage.setItem(PRESETS_KEY, JSON.stringify(list));
    return list;
  }

  function toBase64Utf8(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function fromBase64Utf8(b64) {
    const norm = b64.replace(/-/g, "+").replace(/_/g, "/");
    const pad = norm.length % 4 === 0 ? "" : "=".repeat(4 - (norm.length % 4));
    const bin = atob(norm + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function encodeShareHash(state) {
    const json = JSON.stringify(state);
    const encoded = toBase64Utf8(json);
    if (encoded.length > 16000) {
      return { ok: false, error: "Design is too large for a share URL. Export as .json file instead." };
    }
    const baseUrl = window.location.href.split("#")[0];
    return { ok: true, url: `${baseUrl}#share=${encoded}` };
  }

  function decodeShareHash(hashStr) {
    const hash = hashStr || window.location.hash || "";
    if (!hash.startsWith("#share=")) return null;
    try {
      const json = fromBase64Utf8(hash.slice(7));
      const parsed = JSON.parse(json);
      return normalizeImportedData(parsed);
    } catch (_) {
      return null;
    }
  }

  // Accepts either Studio internal state OR raw Discord Webhook/Message API JSON
  function normalizeImportedData(raw) {
    if (!raw || typeof raw !== "object") return null;

    // Raw Discord payload detection (e.g. has embeds with numeric color or components with type:1)
    const looksLikeDiscordApi =
      "avatar_url" in raw ||
      (Array.isArray(raw.embeds) && raw.embeds.some((e) => typeof e.color === "number" || (e.image && typeof e.image === "object"))) ||
      (Array.isArray(raw.components) && raw.components.some((r) => r.type === 1));

    if (looksLikeDiscordApi) {
      const embeds = (Array.isArray(raw.embeds) ? raw.embeds : []).slice(0, 10).map((em) => {
        const ts = em.timestamp ? String(em.timestamp).slice(0, 16) : "";
        return {
          title: em.title || "",
          url: em.url || "",
          description: em.description || "",
          color: typeof em.color === "number" ? root.intToHex(em.color) : (em.color || "#5865f2"),
          author: {
            name: (em.author && em.author.name) || "",
            url: (em.author && em.author.url) || "",
            icon_url: (em.author && em.author.icon_url) || ""
          },
          thumbnail: (em.thumbnail && em.thumbnail.url) || "",
          image: (em.image && em.image.url) || "",
          footer: {
            text: (em.footer && em.footer.text) || "",
            icon_url: (em.footer && em.footer.icon_url) || ""
          },
          timestampEnabled: Boolean(em.timestamp),
          timestampValue: ts,
          fields: Array.isArray(em.fields)
            ? em.fields.slice(0, 25).map((f) => ({
                name: f.name || "",
                value: f.value || "",
                inline: Boolean(f.inline)
              }))
            : []
        };
      });

      const components = (Array.isArray(raw.components) ? raw.components : []).slice(0, 5).map((row) => {
        const children = Array.isArray(row.components) ? row.components : [];
        if (children.length > 0 && children[0].type === 3) {
          const sel = children[0];
          return {
            kind: "select",
            select: {
              custom_id: sel.custom_id || "imported_select",
              placeholder: sel.placeholder || "Choose an option...",
              min_values: sel.min_values ?? 1,
              max_values: sel.max_values ?? 1,
              disabled: Boolean(sel.disabled),
              options: (Array.isArray(sel.options) ? sel.options : []).map((o) => ({
                label: o.label || "Option",
                value: o.value || "opt",
                description: o.description || "",
                emoji: (o.emoji && o.emoji.name) || "",
                default: Boolean(o.default)
              }))
            }
          };
        }
        return {
          kind: "buttons",
          buttons: children
            .filter((c) => c.type === 2)
            .slice(0, 5)
            .map((b, idx) => ({
              style: b.style || 1,
              label: b.label || "",
              emoji: (b.emoji && b.emoji.name) || "",
              custom_id: b.custom_id || `btn_${idx + 1}`,
              url: b.url || "https://discord.com",
              disabled: Boolean(b.disabled)
            }))
        };
      });

      return {
        username: raw.username || (raw.author && raw.author.username) || "Studio Bot",
        avatarUrl: raw.avatar_url || "",
        content: raw.content || "",
        embeds,
        components
      };
    }

    // Studio state schema normalization
    return {
      username: typeof raw.username === "string" ? raw.username : "Studio Bot",
      avatarUrl: typeof raw.avatarUrl === "string" ? raw.avatarUrl : "",
      content: typeof raw.content === "string" ? raw.content : "",
      embeds: Array.isArray(raw.embeds) ? raw.embeds : [],
      components: Array.isArray(raw.components) ? raw.components : []
    };
  }

  root.saveDraft = saveDraft;
  root.loadDraft = loadDraft;
  root.loadSettings = loadSettings;
  root.saveSettings = saveSettings;
  root.getPresets = getPresets;
  root.savePreset = savePreset;
  root.deletePreset = deletePreset;
  root.encodeShareHash = encodeShareHash;
  root.decodeShareHash = decodeShareHash;
  root.normalizeImportedData = normalizeImportedData;
})(window);
