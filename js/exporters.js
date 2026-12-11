(function (global) {
  "use strict";

  const root = (global.EmbedStudio = global.EmbedStudio || {});

  function pyStr(val) {
    return JSON.stringify(String(val ?? ""));
  }

  function jsStr(val) {
    return JSON.stringify(String(val ?? ""));
  }

  function pyBool(val) {
    return val ? "True" : "False";
  }

  function exportJSON(state, includeComponents) {
    const payload = root.buildDiscordPayload(state, {
      includeComponents: includeComponents !== false
    });
    return JSON.stringify(payload, null, 2);
  }

  function exportDiscordPy(state) {
    const payload = root.buildDiscordPayload(state, { includeComponents: true });
    const lines = [
      "import datetime",
      "import discord",
      ""
    ];

    const hasComponents = Array.isArray(payload.components) && payload.components.length > 0;

    if (hasComponents) {
      lines.push("class StudioView(discord.ui.View):");
      lines.push("    def __init__(self):");
      lines.push("        super().__init__(timeout=None)");

      // Link buttons & custom selects added dynamically in __init__
      let dynamicSelectCounter = 0;
      let callbackButtons = [];
      let callbackSelects = [];

      payload.components.forEach((row, rIdx) => {
        (row.components || []).forEach((comp, cIdx) => {
          if (comp.type === 2 && comp.style === 5) {
            const parts = [
              `label=${pyStr(comp.label || "Link")}`,
              `url=${pyStr(comp.url || "https://discord.com")}`,
              `row=${rIdx}`
            ];
            if (comp.emoji && comp.emoji.name) parts.push(`emoji=${pyStr(comp.emoji.name)}`);
            if (comp.disabled) parts.push("disabled=True");
            lines.push(`        self.add_item(discord.ui.Button(${parts.join(", ")}))`);
          } else if (comp.type === 2) {
            callbackButtons.push({ comp, rIdx, idx: callbackButtons.length + 1 });
          } else if (comp.type === 3) {
            dynamicSelectCounter++;
            callbackSelects.push({ comp, rIdx, idx: dynamicSelectCounter });
          }
        });
      });

      if (callbackButtons.length === 0 && callbackSelects.length === 0) {
        lines.push("");
      }

      const styleMap = {
        1: "discord.ButtonStyle.primary",
        2: "discord.ButtonStyle.secondary",
        3: "discord.ButtonStyle.success",
        4: "discord.ButtonStyle.danger"
      };

      callbackButtons.forEach(({ comp, rIdx, idx }) => {
        const args = [];
        if (comp.label) args.push(`label=${pyStr(comp.label)}`);
        args.push(`style=${styleMap[comp.style] || "discord.ButtonStyle.primary"}`);
        args.push(`custom_id=${pyStr(comp.custom_id || "btn_" + idx)}`);
        if (comp.emoji && comp.emoji.name) args.push(`emoji=${pyStr(comp.emoji.name)}`);
        if (comp.disabled) args.push("disabled=True");
        args.push(`row=${rIdx}`);

        lines.push("");
        lines.push(`    @discord.ui.button(${args.join(", ")})`);
        lines.push(`    async def button_${idx}(self, interaction: discord.Interaction, button: discord.ui.Button):`);
        lines.push(`        await interaction.response.send_message(${pyStr("Clicked " + (comp.label || comp.custom_id))}, ephemeral=True)`);
      });

      callbackSelects.forEach(({ comp, rIdx, idx }) => {
        const optsCode = (comp.options || []).map((o) => {
          const p = [`label=${pyStr(o.label)}`, `value=${pyStr(o.value)}`];
          if (o.description) p.push(`description=${pyStr(o.description)}`);
          if (o.emoji && o.emoji.name) p.push(`emoji=${pyStr(o.emoji.name)}`);
          return `            discord.SelectOption(${p.join(", ")})`;
        });
        const selArgs = [
          `custom_id=${pyStr(comp.custom_id || "select_" + idx)}`,
          `placeholder=${pyStr(comp.placeholder || "Choose an option...")}`,
          `min_values=${comp.min_values ?? 1}`,
          `max_values=${comp.max_values ?? 1}`,
          `row=${rIdx}`
        ];
        if (comp.disabled) selArgs.push("disabled=True");

        lines.push("");
        lines.push("    @discord.ui.select(");
        lines.push(`        ${selArgs.join(",\n        ")},`);
        lines.push("        options=[");
        lines.push(optsCode.join(",\n"));
        lines.push("        ],");
        lines.push("    )");
        lines.push(`    async def select_${idx}(self, interaction: discord.Interaction, select: discord.ui.Select):`);
        lines.push(`        await interaction.response.send_message(f"Selected: {', '.join(select.values)}", ephemeral=True)`);
      });

      lines.push("");
      lines.push("");
    }

    lines.push("async def send_studio_message(channel: discord.abc.Messageable):");
    const embedVars = [];

    (payload.embeds || []).forEach((em, idx) => {
      const varName = `embed_${idx + 1}`;
      embedVars.push(varName);
      const initArgs = [];
      if (em.title) initArgs.push(`title=${pyStr(em.title)}`);
      if (em.description) initArgs.push(`description=${pyStr(em.description)}`);
      if (em.url) initArgs.push(`url=${pyStr(em.url)}`);
      if (typeof em.color === "number") {
        initArgs.push(`color=discord.Color(0x${em.color.toString(16).padStart(6, "0")})`);
      }
      if (em.timestamp) {
        initArgs.push(`timestamp=datetime.datetime.fromisoformat(${pyStr(em.timestamp.replace("Z", "+00:00"))})`);
      }

      lines.push(`    ${varName} = discord.Embed(`);
      if (initArgs.length > 0) {
        lines.push(`        ${initArgs.join(",\n        ")}`);
      }
      lines.push("    )");

      if (em.author) {
        const aParts = [`name=${pyStr(em.author.name || "")}`];
        if (em.author.url) aParts.push(`url=${pyStr(em.author.url)}`);
        if (em.author.icon_url) aParts.push(`icon_url=${pyStr(em.author.icon_url)}`);
        lines.push(`    ${varName}.set_author(${aParts.join(", ")})`);
      }
      if (em.thumbnail && em.thumbnail.url) {
        lines.push(`    ${varName}.set_thumbnail(url=${pyStr(em.thumbnail.url)})`);
      }
      if (em.image && em.image.url) {
        lines.push(`    ${varName}.set_image(url=${pyStr(em.image.url)})`);
      }
      if (em.footer) {
        const fParts = [];
        if (em.footer.text) fParts.push(`text=${pyStr(em.footer.text)}`);
        if (em.footer.icon_url) fParts.push(`icon_url=${pyStr(em.footer.icon_url)}`);
        lines.push(`    ${varName}.set_footer(${fParts.join(", ")})`);
      }
      (em.fields || []).forEach((f) => {
        lines.push(
          `    ${varName}.add_field(name=${pyStr(f.name)}, value=${pyStr(f.value)}, inline=${pyBool(f.inline)})`
        );
      });
      lines.push("");
    });

    const sendArgs = [];
    if (payload.content) sendArgs.push(`content=${pyStr(payload.content)}`);
    if (embedVars.length === 1) {
      sendArgs.push(`embed=${embedVars[0]}`);
    } else if (embedVars.length > 1) {
      sendArgs.push(`embeds=[${embedVars.join(", ")}]`);
    }
    if (hasComponents) {
      sendArgs.push("view=StudioView()");
    }

    lines.push(`    await channel.send(${sendArgs.join(", ")})`);
    return lines.join("\n");
  }

  function exportDiscordJs(state) {
    const payload = root.buildDiscordPayload(state, { includeComponents: true });
    const hasButtons = (payload.components || []).some((r) =>
      (r.components || []).some((c) => c.type === 2)
    );
    const hasSelects = (payload.components || []).some((r) =>
      (r.components || []).some((c) => c.type === 3)
    );

    const imports = ["EmbedBuilder"];
    if (hasButtons || hasSelects) imports.push("ActionRowBuilder");
    if (hasButtons) imports.push("ButtonBuilder", "ButtonStyle");
    if (hasSelects) imports.push("StringSelectMenuBuilder", "StringSelectMenuOptionBuilder");

    const lines = [
      `const { ${imports.join(", ")} } = require("discord.js");`,
      ""
    ];

    const embedVars = [];
    (payload.embeds || []).forEach((em, idx) => {
      const varName = `embed${idx + 1}`;
      embedVars.push(varName);
      lines.push(`const ${varName} = new EmbedBuilder()`);
      if (em.title) lines.push(`  .setTitle(${jsStr(em.title)})`);
      if (em.url) lines.push(`  .setURL(${jsStr(em.url)})`);
      if (em.description) lines.push(`  .setDescription(${jsStr(em.description)})`);
      if (typeof em.color === "number") lines.push(`  .setColor(0x${em.color.toString(16).padStart(6, "0")})`);
      if (em.author) {
        const aObj = { name: em.author.name || "" };
        if (em.author.url) aObj.url = em.author.url;
        if (em.author.icon_url) aObj.iconURL = em.author.icon_url;
        lines.push(`  .setAuthor(${JSON.stringify(aObj)})`);
      }
      if (em.thumbnail && em.thumbnail.url) lines.push(`  .setThumbnail(${jsStr(em.thumbnail.url)})`);
      if (em.image && em.image.url) lines.push(`  .setImage(${jsStr(em.image.url)})`);
      if (em.footer) {
        const fObj = { text: em.footer.text || "" };
        if (em.footer.icon_url) fObj.iconURL = em.footer.icon_url;
        lines.push(`  .setFooter(${JSON.stringify(fObj)})`);
      }
      if (em.timestamp) lines.push(`  .setTimestamp(new Date(${jsStr(em.timestamp)}))`);
      if (em.fields && em.fields.length > 0) {
        lines.push(
          `  .addFields(${em.fields.map((f) => JSON.stringify({ name: f.name, value: f.value, inline: Boolean(f.inline) })).join(", ")})`
        );
      }
      lines[lines.length - 1] += ";";
      lines.push("");
    });

    const rowVars = [];
    const btnStyleMap = {
      1: "ButtonStyle.Primary",
      2: "ButtonStyle.Secondary",
      3: "ButtonStyle.Success",
      4: "ButtonStyle.Danger",
      5: "ButtonStyle.Link"
    };

    (payload.components || []).forEach((row, rIdx) => {
      const rowVar = `row${rIdx + 1}`;
      rowVars.push(rowVar);
      const itemExprs = (row.components || []).map((comp) => {
        if (comp.type === 2) {
          const chain = ["new ButtonBuilder()"];
          chain.push(`.setStyle(${btnStyleMap[comp.style] || "ButtonStyle.Primary"})`);
          if (comp.label) chain.push(`.setLabel(${jsStr(comp.label)})`);
          if (comp.emoji && comp.emoji.name) chain.push(`.setEmoji(${jsStr(comp.emoji.name)})`);
          if (comp.style === 5) {
            chain.push(`.setURL(${jsStr(comp.url || "https://discord.com")})`);
          } else {
            chain.push(`.setCustomId(${jsStr(comp.custom_id || "btn")})`);
          }
          if (comp.disabled) chain.push(".setDisabled(true)");
          return chain.join("");
        }

        const chain = [
          "new StringSelectMenuBuilder()",
          `.setCustomId(${jsStr(comp.custom_id || "select")})`
        ];
        if (comp.placeholder) chain.push(`.setPlaceholder(${jsStr(comp.placeholder)})`);
        if (typeof comp.min_values === "number") chain.push(`.setMinValues(${comp.min_values})`);
        if (typeof comp.max_values === "number") chain.push(`.setMaxValues(${comp.max_values})`);
        if (comp.disabled) chain.push(".setDisabled(true)");
        const optExprs = (comp.options || []).map((o) => {
          const oc = [
            "new StringSelectMenuOptionBuilder()",
            `.setLabel(${jsStr(o.label)})`,
            `.setValue(${jsStr(o.value)})`
          ];
          if (o.description) oc.push(`.setDescription(${jsStr(o.description)})`);
          if (o.emoji && o.emoji.name) oc.push(`.setEmoji(${jsStr(o.emoji.name)})`);
          return oc.join("");
        });
        chain.push(`.addOptions(${optExprs.join(", ")})`);
        return chain.join("");
      });

      lines.push(`const ${rowVar} = new ActionRowBuilder().addComponents(`);
      lines.push(`  ${itemExprs.join(",\n  ")}`);
      lines.push(");");
      lines.push("");
    });

    const msgProps = [];
    if (payload.content) msgProps.push(`  content: ${jsStr(payload.content)}`);
    if (embedVars.length > 0) msgProps.push(`  embeds: [${embedVars.join(", ")}]`);
    if (rowVars.length > 0) msgProps.push(`  components: [${rowVars.join(", ")}]`);

    lines.push("await channel.send({");
    lines.push(msgProps.join(",\n"));
    lines.push("});");

    return lines.join("\n");
  }

  function exportCurl(state, webhookUrl, includeComponents) {
    const json = exportJSON(state, includeComponents);
    const url =
      webhookUrl && root.isValidWebhookUrl && root.isValidWebhookUrl(webhookUrl)
        ? webhookUrl.trim()
        : "https://discord.com/api/webhooks/YOUR_WEBHOOK_ID/YOUR_WEBHOOK_TOKEN";

    const escapedJson = json.replace(/'/g, "'\\''");
    return [
      `curl -X POST "${url}?wait=true" \\`,
      `  -H "Content-Type: application/json" \\`,
      `  -d '${escapedJson}'`
    ].join("\n");
  }

  root.exportJSON = exportJSON;
  root.exportDiscordPy = exportDiscordPy;
  root.exportDiscordJs = exportDiscordJs;
  root.exportCurl = exportCurl;
})(window);
