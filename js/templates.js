(function (global) {
  "use strict";

  const root = (global.EmbedStudio = global.EmbedStudio || {});

  function createEmptyField() {
    return {
      name: "Field Title",
      value: "Field value supporting **Discord** markdown.",
      inline: true
    };
  }

  function createEmptyEmbed() {
    return {
      title: "New Embed Title",
      url: "",
      description: "Write your embed description here. Supports **bold**, `inline code`, [links](https://discord.com), and ||spoilers||.",
      color: "#5865f2",
      author: {
        name: "",
        url: "",
        icon_url: ""
      },
      thumbnail: "",
      image: "",
      footer: {
        text: "",
        icon_url: ""
      },
      timestampEnabled: false,
      timestampValue: "",
      fields: []
    };
  }

  function createDefaultButton(index) {
    return {
      style: 1,
      label: "Button " + (index || 1),
      emoji: "",
      custom_id: "btn_" + Math.random().toString(36).slice(2, 8),
      url: "https://discord.com",
      disabled: false
    };
  }

  function createDefaultRow(kind) {
    if (kind === "select") {
      return {
        kind: "select",
        select: {
          custom_id: "select_" + Math.random().toString(36).slice(2, 8),
          placeholder: "Choose an option...",
          min_values: 1,
          max_values: 1,
          disabled: false,
          options: [
            { label: "Option One", value: "opt_1", description: "First choice description", emoji: "✨", default: false },
            { label: "Option Two", value: "opt_2", description: "Second choice description", emoji: "🚀", default: false }
          ]
        }
      };
    }
    return {
      kind: "buttons",
      buttons: [createDefaultButton(1)]
    };
  }

  const TEMPLATES = [
    {
      id: "welcome",
      tag: "Community",
      name: "Server Welcome & Rules",
      description: "Clean onboarding hub with inline info fields and official Link buttons.",
      state: {
        username: "Studio Guide",
        avatarUrl: "https://cdn.discordapp.com/embed/avatars/0.png",
        content: "Welcome to the server, @everyone! Read the quick guide below before jumping in.",
        embeds: [
          {
            title: "Welcome to Our Community Hub",
            url: "https://discord.com",
            description: "### Getting Started\nTake a moment to check our rules and grab your roles so you never miss announcements.\n\n- Be respectful and constructive\n- Keep topics in their matching channels\n- No spam, phishing, or self-promotion",
            color: "#5865f2",
            author: {
              name: "Official Server Onboarding",
              url: "",
              icon_url: "https://cdn.discordapp.com/embed/avatars/1.png"
            },
            thumbnail: "https://cdn.discordapp.com/embed/avatars/2.png",
            image: "",
            footer: {
              text: "Discord Embed Studio • Community Preset",
              icon_url: "https://cdn.discordapp.com/embed/avatars/0.png"
            },
            timestampEnabled: true,
            timestampValue: "",
            fields: [
              { name: "Rules Channel", value: "<#100000000000000001>", inline: true },
              { name: "Self Roles", value: "<#100000000000000002>", inline: true },
              { name: "Support Desk", value: "<#100000000000000003>", inline: true }
            ]
          }
        ],
        components: [
          {
            kind: "buttons",
            buttons: [
              { style: 5, label: "Read Full Guidelines", emoji: "📜", custom_id: "", url: "https://discord.com/guidelines", disabled: false },
              { style: 5, label: "Project GitHub", emoji: "⭐", custom_id: "", url: "https://github.com", disabled: false }
            ]
          }
        ]
      }
    },
    {
      id: "changelog",
      tag: "Release",
      name: "Release Changelog v2.0",
      description: "Developer release notes with code block, inline metadata, and release link.",
      state: {
        username: "Release Bot",
        avatarUrl: "https://cdn.discordapp.com/embed/avatars/4.png",
        content: "",
        embeds: [
          {
            title: "v2.4.0 — Real-Time Sync & Faster Exports",
            url: "https://github.com",
            description: "### What's New\n- **Live API v10 Validator** with instant character limit tracking\n- **One-click Exporters** for `discord.py`, `discord.js`, and `cURL`\n- Fixed inline grid wrapping on mobile clients\n\n```bash\ngit pull origin main && npm test\n```",
            color: "#22c55e",
            author: {
              name: "Release Pipeline",
              url: "https://github.com",
              icon_url: "https://cdn.discordapp.com/embed/avatars/4.png"
            },
            thumbnail: "",
            image: "",
            footer: {
              text: "Deployed to Production",
              icon_url: ""
            },
            timestampEnabled: true,
            timestampValue: "",
            fields: [
              { name: "Version", value: "`v2.4.0`", inline: true },
              { name: "Status", value: "Passing", inline: true },
              { name: "Build Time", value: "14s", inline: true }
            ]
          }
        ],
        components: [
          {
            kind: "buttons",
            buttons: [
              { style: 5, label: "View Release Notes", emoji: "🚀", custom_id: "", url: "https://github.com", disabled: false },
              { style: 2, label: "Subscribe Updates", emoji: "🔔", custom_id: "sub_changelog", url: "", disabled: false }
            ]
          }
        ]
      }
    },
    {
      id: "ticket",
      tag: "Support",
      name: "Support Ticket Panel",
      description: "Interactive helpdesk message combining action buttons and a category dropdown.",
      state: {
        username: "Support Desk",
        avatarUrl: "https://cdn.discordapp.com/embed/avatars/3.png",
        content: "",
        embeds: [
          {
            title: "Need Assistance? Open a Ticket",
            url: "",
            description: "Select a category below to start a private support thread with our staff team.\n\n> Average response time is **under 15 minutes** during active hours.",
            color: "#3b82f6",
            author: {
              name: "Help Center",
              url: "",
              icon_url: ""
            },
            thumbnail: "",
            image: "",
            footer: {
              text: "Please do not open duplicate tickets.",
              icon_url: ""
            },
            timestampEnabled: false,
            timestampValue: "",
            fields: [
              { name: "General Help", value: "Questions, roles, or bug reports", inline: true },
              { name: "Billing / Orders", value: "Invoices, upgrades, or refunds", inline: true }
            ]
          }
        ],
        components: [
          {
            kind: "buttons",
            buttons: [
              { style: 1, label: "General Support", emoji: "🎫", custom_id: "ticket_general", url: "", disabled: false },
              { style: 3, label: "Order & Billing", emoji: "💳", custom_id: "ticket_billing", url: "", disabled: false },
              { style: 4, label: "Report Abuse", emoji: "🛡️", custom_id: "ticket_report", url: "", disabled: false }
            ]
          },
          {
            kind: "select",
            select: {
              custom_id: "ticket_topic_select",
              placeholder: "Or pick a specific issue topic...",
              min_values: 1,
              max_values: 1,
              disabled: false,
              options: [
                { label: "Technical Bug", value: "bug", description: "Something is broken or crashing", emoji: "🐛", default: false },
                { label: "Partnership Inquiry", value: "partner", description: "Collaborate with our community", emoji: "🤝", default: false },
                { label: "Appeal Moderation", value: "appeal", description: "Request a review of a mute or warn", emoji: "⚖️", default: false }
              ]
            }
          }
        ]
      }
    },
    {
      id: "roles",
      tag: "Interactive",
      name: "Self-Role & House Selector",
      description: "Multi-button interactive role picker inspired by Discord HypeSquad hubs.",
      state: {
        username: "Role Manager",
        avatarUrl: "https://cdn.discordapp.com/embed/avatars/5.png",
        content: "",
        embeds: [
          {
            title: "Choose Your Community House & Pings",
            url: "",
            description: "Click a button below to toggle your profile role color, or pick notification roles from the dropdown.",
            color: "#9b59b6",
            author: { name: "Self-Service Roles", url: "", icon_url: "" },
            thumbnail: "",
            image: "",
            footer: { text: "Click again anytime to remove a role", icon_url: "" },
            timestampEnabled: false,
            timestampValue: "",
            fields: [
              { name: "Bravery", value: "Bold builders & pioneers", inline: true },
              { name: "Brilliance", value: "Creative minds & designers", inline: true },
              { name: "Balance", value: "Helpers & community anchors", inline: true }
            ]
          }
        ],
        components: [
          {
            kind: "buttons",
            buttons: [
              { style: 1, label: "Bravery", emoji: "💜", custom_id: "role_bravery", url: "", disabled: false },
              { style: 4, label: "Brilliance", emoji: "🧡", custom_id: "role_brilliance", url: "", disabled: false },
              { style: 3, label: "Balance", emoji: "🩵", custom_id: "role_balance", url: "", disabled: false },
              { style: 2, label: "Clear", emoji: "✖️", custom_id: "role_clear", url: "", disabled: false }
            ]
          }
        ]
      }
    },
    {
      id: "giveaway",
      tag: "Event",
      name: "Nitro Giveaway Event",
      description: "Eye-catching giveaway embed with dynamic Discord relative timestamp.",
      state: {
        username: "Giveaway Host",
        avatarUrl: "https://cdn.discordapp.com/embed/avatars/2.png",
        content: "🎉 **WEEKEND GIVEAWAY LIVE!**",
        embeds: [
          {
            title: "1x Discord Nitro (1 Month) Giveaway",
            url: "",
            description: "Click **Enter Giveaway** below for a chance to win!\n-# Winner is drawn automatically when the countdown ends.",
            color: "#f59e0b",
            author: { name: "Community Events", url: "", icon_url: "" },
            thumbnail: "",
            image: "",
            footer: { text: "1 Winner • Hosted by Staff", icon_url: "" },
            timestampEnabled: true,
            timestampValue: "",
            fields: [
              { name: "Ends In", value: "<t:1893456000:R>", inline: true },
              { name: "Entries", value: "`128` participants", inline: true },
              { name: "Requirement", value: "Server Level 3+", inline: true }
            ]
          }
        ],
        components: [
          {
            kind: "buttons",
            buttons: [
              { style: 3, label: "Enter Giveaway (128)", emoji: "🎁", custom_id: "gw_enter", url: "", disabled: false },
              { style: 2, label: "Check Odds", emoji: "📊", custom_id: "gw_odds", url: "", disabled: false }
            ]
          }
        ]
      }
    },
    {
      id: "showcase",
      tag: "Store / Product",
      name: "Digital Product Showcase",
      description: "Structured product showcase card with pricing, perks, and purchase actions.",
      state: {
        username: "Product Showcase",
        avatarUrl: "https://cdn.discordapp.com/embed/avatars/1.png",
        content: "",
        embeds: [
          {
            title: "Pro Bot Hosting & Dashboard Kit",
            url: "https://github.com",
            description: "Everything you need to launch a custom Discord community bot with zero boilerplate.\n\n- **99.9% Uptime** Docker setup\n- **Slash Commands** & Persistent Buttons\n- **MIT Licensed** clean source code",
            color: "#06b6d4",
            author: { name: "Featured Package", url: "", icon_url: "" },
            thumbnail: "",
            image: "",
            footer: { text: "Instant delivery via DM after checkout", icon_url: "" },
            timestampEnabled: false,
            timestampValue: "",
            fields: [
              { name: "License", value: "Open Source (MIT)", inline: true },
              { name: "Runtime", value: "Node.js 20+ / Python 3.11+", inline: true }
            ]
          }
        ],
        components: [
          {
            kind: "buttons",
            buttons: [
              { style: 5, label: "Star on GitHub", emoji: "⭐", custom_id: "", url: "https://github.com", disabled: false },
              { style: 1, label: "Request Demo", emoji: "💬", custom_id: "req_demo", url: "", disabled: false }
            ]
          }
        ]
      }
    }
  ];

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function createDefaultState() {
    return deepClone(TEMPLATES[0].state);
  }

  root.TEMPLATES = TEMPLATES;
  root.deepClone = deepClone;
  root.createEmptyField = createEmptyField;
  root.createEmptyEmbed = createEmptyEmbed;
  root.createDefaultButton = createDefaultButton;
  root.createDefaultRow = createDefaultRow;
  root.createDefaultState = createDefaultState;
})(window);
