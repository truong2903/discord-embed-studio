(function (global) {
  "use strict";

  const root = (global.EmbedStudio = global.EmbedStudio || {});

  const LIMITS = {
    CONTENT_MAX: 2000,
    USERNAME_MAX: 80,
    EMBEDS_MAX: 10,
    EMBED_TOTAL_MAX: 6000,
    TITLE_MAX: 256,
    DESCRIPTION_MAX: 4096,
    FIELDS_MAX: 25,
    FIELD_NAME_MAX: 256,
    FIELD_VALUE_MAX: 1024,
    FOOTER_TEXT_MAX: 2048,
    AUTHOR_NAME_MAX: 256,
    ACTION_ROWS_MAX: 5,
    BUTTONS_PER_ROW_MAX: 5,
    SELECT_OPTIONS_MAX: 25,
    BUTTON_LABEL_MAX: 80,
    CUSTOM_ID_MAX: 100,
    PLACEHOLDER_MAX: 150,
    OPTION_LABEL_MAX: 100,
    OPTION_VALUE_MAX: 100,
    OPTION_DESC_MAX: 100
  };

  function isSafeUrl(url) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch (_) {
      return false;
    }
  }

  function hexToInt(hex) {
    if (typeof hex === "number" && Number.isFinite(hex)) {
      return Math.max(0, Math.min(0xffffff, Math.floor(hex)));
    }
    if (typeof hex !== "string") return 0x5865f2;
    const clean = hex.trim().replace(/^#/, "");
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return 0x5865f2;
    return parseInt(clean, 16);
  }

  function intToHex(num) {
    if (typeof num !== "number" || !Number.isFinite(num)) return "#5865f2";
    const clamped = Math.max(0, Math.min(0xffffff, Math.floor(num)));
    return "#" + clamped.toString(16).padStart(6, "0");
  }

  function calcEmbedChars(embed) {
    if (!embed) return 0;
    let total = 0;
    if (embed.title) total += embed.title.length;
    if (embed.description) total += embed.description.length;
    if (embed.author && embed.author.name) total += embed.author.name.length;
    if (embed.footer && embed.footer.text) total += embed.footer.text.length;
    if (Array.isArray(embed.fields)) {
      for (const f of embed.fields) {
        if (f.name) total += f.name.length;
        if (f.value) total += f.value.length;
      }
    }
    return total;
  }

  function parseEmojiInput(raw) {
    if (!raw || typeof raw !== "string") return undefined;
    const trimmed = raw.trim();
    if (!trimmed) return undefined;
    const customMatch = trimmed.match(/^<(a)?:([a-zA-Z0-9_~]+):(\d+)>$/);
    if (customMatch) {
      return {
        animated: Boolean(customMatch[1]),
        name: customMatch[2],
        id: customMatch[3]
      };
    }
    return { name: trimmed };
  }

  function buildEmbedPayload(embed) {
    const out = {};
    if (embed.title && embed.title.trim()) out.title = embed.title;
    if (embed.description && embed.description.trim()) out.description = embed.description;
    if (embed.url && embed.url.trim()) out.url = embed.url.trim();
    if (embed.color) out.color = hexToInt(embed.color);

    if (embed.timestampEnabled) {
      if (embed.timestampValue) {
        const dt = new Date(embed.timestampValue);
        out.timestamp = Number.isNaN(dt.getTime()) ? new Date().toISOString() : dt.toISOString();
      } else {
        out.timestamp = new Date().toISOString();
      }
    }

    if (embed.author && (embed.author.name || embed.author.url || embed.author.icon_url)) {
      const author = {};
      if (embed.author.name && embed.author.name.trim()) author.name = embed.author.name;
      if (embed.author.url && embed.author.url.trim()) author.url = embed.author.url.trim();
      if (embed.author.icon_url && embed.author.icon_url.trim()) author.icon_url = embed.author.icon_url.trim();
      if (Object.keys(author).length > 0) out.author = author;
    }

    if (embed.thumbnail && embed.thumbnail.trim()) {
      out.thumbnail = { url: embed.thumbnail.trim() };
    }

    if (embed.image && embed.image.trim()) {
      out.image = { url: embed.image.trim() };
    }

    if (embed.footer && (embed.footer.text || embed.footer.icon_url)) {
      const footer = {};
      if (embed.footer.text && embed.footer.text.trim()) footer.text = embed.footer.text;
      if (embed.footer.icon_url && embed.footer.icon_url.trim()) footer.icon_url = embed.footer.icon_url.trim();
      if (Object.keys(footer).length > 0) out.footer = footer;
    }

    if (Array.isArray(embed.fields) && embed.fields.length > 0) {
      const validFields = embed.fields
        .filter((f) => (f.name && f.name.trim()) || (f.value && f.value.trim()))
        .map((f) => ({
          name: f.name || "\u200b",
          value: f.value || "\u200b",
          inline: Boolean(f.inline)
        }));
      if (validFields.length > 0) out.fields = validFields;
    }

    return out;
  }

  function buildComponentsPayload(components) {
    if (!Array.isArray(components) || components.length === 0) return [];
    const rows = [];

    for (const row of components) {
      if (!row) continue;
      if (row.kind === "select") {
        const select = row.select || {};
        const options = Array.isArray(select.options)
          ? select.options
              .filter((o) => o && (o.label || o.value))
              .slice(0, LIMITS.SELECT_OPTIONS_MAX)
              .map((o, idx) => {
                const opt = {
                  label: (o.label || ("Option " + (idx + 1))).slice(0, LIMITS.OPTION_LABEL_MAX),
                  value: (o.value || ("opt_" + (idx + 1))).slice(0, LIMITS.OPTION_VALUE_MAX)
                };
                if (o.description && o.description.trim()) {
                  opt.description = o.description.trim().slice(0, LIMITS.OPTION_DESC_MAX);
                }
                const emoji = parseEmojiInput(o.emoji);
                if (emoji) opt.emoji = emoji;
                if (o.default) opt.default = true;
                return opt;
              })
          : [];

        if (options.length === 0) continue;

        const comp = {
          type: 3,
          custom_id: (select.custom_id || "studio_select").slice(0, LIMITS.CUSTOM_ID_MAX),
          options
        };
        if (select.placeholder && select.placeholder.trim()) {
          comp.placeholder = select.placeholder.trim().slice(0, LIMITS.PLACEHOLDER_MAX);
        }
        if (typeof select.min_values === "number" && select.min_values >= 0) {
          comp.min_values = select.min_values;
        }
        if (typeof select.max_values === "number" && select.max_values >= 1) {
          comp.max_values = Math.min(options.length, select.max_values);
        }
        if (select.disabled) comp.disabled = true;

        rows.push({ type: 1, components: [comp] });
      } else {
        const buttons = Array.isArray(row.buttons)
          ? row.buttons.slice(0, LIMITS.BUTTONS_PER_ROW_MAX).map((b, idx) => {
              const style = Number(b.style) || 1;
              const btn = {
                type: 2,
                style
              };
              if (b.label && b.label.trim()) {
                btn.label = b.label.trim().slice(0, LIMITS.BUTTON_LABEL_MAX);
              }
              const emoji = parseEmojiInput(b.emoji);
              if (emoji) btn.emoji = emoji;
              if (!btn.label && !btn.emoji) {
                btn.label = "Button " + (idx + 1);
              }
              if (style === 5) {
                btn.url = (b.url && b.url.trim()) || "https://discord.com";
              } else {
                btn.custom_id = (b.custom_id && b.custom_id.trim()) || ("studio_btn_" + (idx + 1));
              }
              if (b.disabled) btn.disabled = true;
              return btn;
            })
          : [];

        if (buttons.length > 0) {
          rows.push({ type: 1, components: buttons });
        }
      }
    }

    return rows.slice(0, LIMITS.ACTION_ROWS_MAX);
  }

  function buildDiscordPayload(state, options) {
    const opts = options || {};
    const includeComponents = opts.includeComponents !== false;
    const payload = {};

    if (state.username && state.username.trim()) {
      payload.username = state.username.trim().slice(0, LIMITS.USERNAME_MAX);
    }
    if (state.avatarUrl && state.avatarUrl.trim()) {
      payload.avatar_url = state.avatarUrl.trim();
    }
    if (state.content && state.content.length > 0) {
      payload.content = state.content;
    }

    if (Array.isArray(state.embeds) && state.embeds.length > 0) {
      const builtEmbeds = state.embeds
        .map(buildEmbedPayload)
        .filter((e) => Object.keys(e).length > 0);
      if (builtEmbeds.length > 0) {
        payload.embeds = builtEmbeds;
      }
    }

    if (includeComponents && Array.isArray(state.components) && state.components.length > 0) {
      const builtComponents = buildComponentsPayload(state.components);
      if (builtComponents.length > 0) {
        payload.components = builtComponents;
      }
    }

    return payload;
  }

  function validateState(state) {
    const errors = [];
    const warnings = [];
    const contentLen = (state.content || "").length;
    const embeds = Array.isArray(state.embeds) ? state.embeds : [];
    const components = Array.isArray(state.components) ? state.components : [];

    if (contentLen > LIMITS.CONTENT_MAX) {
      errors.push(`Message content exceeds ${LIMITS.CONTENT_MAX} chars (${contentLen}/${LIMITS.CONTENT_MAX}).`);
    }

    if ((state.username || "").length > LIMITS.USERNAME_MAX) {
      errors.push(`Bot username exceeds ${LIMITS.USERNAME_MAX} chars.`);
    }

    if (state.avatarUrl && state.avatarUrl.trim() && !isSafeUrl(state.avatarUrl)) {
      errors.push("Avatar URL must start with http:// or https://.");
    }

    if (embeds.length > LIMITS.EMBEDS_MAX) {
      errors.push(`Maximum ${LIMITS.EMBEDS_MAX} embeds allowed per message (${embeds.length}).`);
    }

    let totalEmbedChars = 0;

    embeds.forEach((embed, idx) => {
      const prefix = `Embed #${idx + 1}`;
      totalEmbedChars += calcEmbedChars(embed);

      if ((embed.title || "").length > LIMITS.TITLE_MAX) {
        errors.push(`${prefix}: Title exceeds ${LIMITS.TITLE_MAX} chars.`);
      }
      if ((embed.description || "").length > LIMITS.DESCRIPTION_MAX) {
        errors.push(`${prefix}: Description exceeds ${LIMITS.DESCRIPTION_MAX} chars.`);
      }
      if (embed.url && embed.url.trim() && !isSafeUrl(embed.url)) {
        errors.push(`${prefix}: Title URL must start with http:// or https://.`);
      }
      if (embed.thumbnail && embed.thumbnail.trim() && !isSafeUrl(embed.thumbnail)) {
        errors.push(`${prefix}: Thumbnail URL must start with http:// or https://.`);
      }
      if (embed.image && embed.image.trim() && !isSafeUrl(embed.image)) {
        errors.push(`${prefix}: Image URL must start with http:// or https://.`);
      }

      const author = embed.author || {};
      if ((author.name || "").length > LIMITS.AUTHOR_NAME_MAX) {
        errors.push(`${prefix}: Author name exceeds ${LIMITS.AUTHOR_NAME_MAX} chars.`);
      }
      if (author.url && author.url.trim() && !isSafeUrl(author.url)) {
        errors.push(`${prefix}: Author URL must start with http:// or https://.`);
      }
      if (author.icon_url && author.icon_url.trim() && !isSafeUrl(author.icon_url)) {
        errors.push(`${prefix}: Author icon URL must start with http:// or https://.`);
      }

      const footer = embed.footer || {};
      if ((footer.text || "").length > LIMITS.FOOTER_TEXT_MAX) {
        errors.push(`${prefix}: Footer text exceeds ${LIMITS.FOOTER_TEXT_MAX} chars.`);
      }
      if (footer.icon_url && footer.icon_url.trim() && !isSafeUrl(footer.icon_url)) {
        errors.push(`${prefix}: Footer icon URL must start with http:// or https://.`);
      }

      const fields = Array.isArray(embed.fields) ? embed.fields : [];
      if (fields.length > LIMITS.FIELDS_MAX) {
        errors.push(`${prefix}: Max ${LIMITS.FIELDS_MAX} fields per embed.`);
      }
      fields.forEach((f, fIdx) => {
        if ((f.name || "").length > LIMITS.FIELD_NAME_MAX) {
          errors.push(`${prefix} Field #${fIdx + 1}: Name exceeds ${LIMITS.FIELD_NAME_MAX} chars.`);
        }
        if ((f.value || "").length > LIMITS.FIELD_VALUE_MAX) {
          errors.push(`${prefix} Field #${fIdx + 1}: Value exceeds ${LIMITS.FIELD_VALUE_MAX} chars.`);
        }
      });
    });

    if (totalEmbedChars > LIMITS.EMBED_TOTAL_MAX) {
      errors.push(`Combined embed characters exceed ${LIMITS.EMBED_TOTAL_MAX} (${totalEmbedChars}/${LIMITS.EMBED_TOTAL_MAX}).`);
    }

    if (components.length > LIMITS.ACTION_ROWS_MAX) {
      errors.push(`Max ${LIMITS.ACTION_ROWS_MAX} component action rows allowed.`);
    }

    const seenCustomIds = new Set();
    components.forEach((row, rIdx) => {
      const rowName = `Row #${rIdx + 1}`;
      if (row.kind === "select") {
        const sel = row.select || {};
        if (!sel.custom_id || !sel.custom_id.trim()) {
          errors.push(`${rowName}: Select menu requires a custom_id.`);
        } else if (sel.custom_id.length > LIMITS.CUSTOM_ID_MAX) {
          errors.push(`${rowName}: Select custom_id exceeds ${LIMITS.CUSTOM_ID_MAX} chars.`);
        } else if (seenCustomIds.has(sel.custom_id)) {
          warnings.push(`${rowName}: Duplicate custom_id "${sel.custom_id}".`);
        } else {
          seenCustomIds.add(sel.custom_id);
        }
        const opts = Array.isArray(sel.options) ? sel.options : [];
        if (opts.length === 0) {
          errors.push(`${rowName}: Select menu must have at least 1 option.`);
        }
        if (opts.length > LIMITS.SELECT_OPTIONS_MAX) {
          errors.push(`${rowName}: Max ${LIMITS.SELECT_OPTIONS_MAX} select options.`);
        }
        opts.forEach((o, oIdx) => {
          if (!o.label || !o.label.trim()) {
            errors.push(`${rowName} Option #${oIdx + 1}: Label is required.`);
          }
          if (!o.value || !o.value.trim()) {
            errors.push(`${rowName} Option #${oIdx + 1}: Value is required.`);
          }
        });
      } else {
        const buttons = Array.isArray(row.buttons) ? row.buttons : [];
        if (buttons.length > LIMITS.BUTTONS_PER_ROW_MAX) {
          errors.push(`${rowName}: Max ${LIMITS.BUTTONS_PER_ROW_MAX} buttons per row.`);
        }
        buttons.forEach((b, bIdx) => {
          const bName = `${rowName} Button #${bIdx + 1}`;
          if ((!b.label || !b.label.trim()) && (!b.emoji || !b.emoji.trim())) {
            errors.push(`${bName}: Label or Emoji is required.`);
          }
          if ((b.label || "").length > LIMITS.BUTTON_LABEL_MAX) {
            errors.push(`${bName}: Label exceeds ${LIMITS.BUTTON_LABEL_MAX} chars.`);
          }
          if (Number(b.style) === 5) {
            if (!isSafeUrl(b.url)) {
              errors.push(`${bName}: Link button requires a valid http(s) URL.`);
            }
          } else {
            if (!b.custom_id || !b.custom_id.trim()) {
              errors.push(`${bName}: Interactive button requires a custom_id.`);
            } else if (b.custom_id.length > LIMITS.CUSTOM_ID_MAX) {
              errors.push(`${bName}: custom_id exceeds ${LIMITS.CUSTOM_ID_MAX} chars.`);
            } else if (seenCustomIds.has(b.custom_id)) {
              warnings.push(`${bName}: Duplicate custom_id "${b.custom_id}".`);
            } else {
              seenCustomIds.add(b.custom_id);
            }
          }
        });
      }
    });

    const hasContent = Boolean(state.content && state.content.trim());
    const hasEmbed = embeds.some((e) => Object.keys(buildEmbedPayload(e)).length > 0);
    if (!hasContent && !hasEmbed && components.length === 0) {
      warnings.push("Message is empty. Add content, an embed, or components.");
    }

    return {
      valid: errors.length === 0,
      totalEmbedChars,
      embedCount: embeds.length,
      contentLen,
      errors,
      warnings
    };
  }

  root.LIMITS = LIMITS;
  root.isSafeUrl = isSafeUrl;
  root.hexToInt = hexToInt;
  root.intToHex = intToHex;
  root.calcEmbedChars = calcEmbedChars;
  root.parseEmojiInput = parseEmojiInput;
  root.buildEmbedPayload = buildEmbedPayload;
  root.buildComponentsPayload = buildComponentsPayload;
  root.buildDiscordPayload = buildDiscordPayload;
  root.validateState = validateState;
})(window);
