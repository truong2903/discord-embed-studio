# Discord Embed & Components Studio

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-22C55E?style=for-the-badge)](https://truong2903.github.io/discord-embed-studio/)
![Static Web App](https://img.shields.io/badge/Zero--Build-HTML%20%2F%20CSS%20%2F%20JS-5865F2?style=for-the-badge)
![Discord API v10](https://img.shields.io/badge/Discord%20API-v10-22C55E?style=for-the-badge)
![GitHub Pages Ready](https://img.shields.io/badge/GitHub%20Pages-Ready-0F172A?style=for-the-badge)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)

> 🌐 **Live Demo:** [https://truong2903.github.io/discord-embed-studio/](https://truong2903.github.io/discord-embed-studio/)

A fast, zero-build **Discord Embed, Buttons & Select Menu Studio** designed for bot developers and community admins. Design rich embeds and interactive components visually with a pixel-accurate Discord preview, validate against official Discord API v10 limits, export production-ready code, or send directly via Webhook.

---

## ✨ Key Features

- **Real-Time Discord Preview**
  - Switch between **Dark**, **Onyx**, and **Light** Discord themes plus **Desktop / Mobile** width toggles.
  - True 12-column inline field layout, full Discord markdown (headings, subtext `-#`, blockquotes, code blocks, masked links, spoilers `||...||`, dynamic timestamps `<t:UNIX:R>`), and interactive component previews (clickable spoilers, buttons, and expandable select menus).
- **Multi-Embed & Interactive Components Builder**
  - Build up to **10 embeds** per message with color swatches, author, thumbnail, banner image, footer, timestamp picker, and up to **25 fields** per embed.
  - Design up to **5 Action Rows** of **Buttons** (`Primary`, `Secondary`, `Success`, `Danger`, `Link`) and **String Select Menus** (up to 25 options).
- **1-Click Code Exporters**
  - Instantly export clean, ready-to-paste code for:
    - **Discord API v10 JSON**
    - **Python (`discord.py` v2.x)** including `discord.ui.View`, `@discord.ui.button`, and `@discord.ui.select`
    - **JavaScript (`discord.js` v14)** including `EmbedBuilder`, `ActionRowBuilder`, `ButtonBuilder`, and `StringSelectMenuBuilder`
    - **cURL** command
- **Direct Webhook Sender & Message Editor**
  - Send new messages (`POST ?wait=true`), target threads (`thread_id`), or **load & edit existing webhook messages** (`GET` / `PATCH /messages/{id}`).
  - Webhook URLs are kept strictly in memory and never stored in `localStorage`.
- **Live Discord API v10 Limit Meter**
  - Tracks total embed characters (`6000` max), per-field limits, safe `http(s)` URL checks, and required `custom_id` / Link URLs before sending.
- **Templates, Presets, JSON Import & Shareable Links**
  - Includes **6 starter templates** (Welcome & Rules, Release Changelog, Support Ticket Panel, Role Selector, Nitro Giveaway, Product Showcase).
  - Save unlimited local presets, import raw Discord API JSON payloads, or generate a base64 `#share=...` link.
  - Bilingual UI toggle (**EN / VI**).

---

## 🚀 Quick Start

### Option 1: Open Locally (Zero Dependencies)
```bash
git clone https://github.com/truong2903/discord-embed-studio.git
cd discord-embed-studio
```
Double-click [`index.html`](index.html) in your browser, or run [`run.bat`](run.bat) on Windows to launch a local server at `http://localhost:8765`.

### Option 2: Deploy Free on GitHub Pages
This repository already includes [`.github/workflows/pages.yml`](.github/workflows/pages.yml):
1. Push this folder as a GitHub repository.
2. Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every push to `main` automatically publishes the live web studio!

---

## 📏 Discord API v10 Limits Enforced

| Element | Official Limit |
| :--- | :--- |
| Message Content | `2,000` characters |
| Embeds per Message | `10` embeds |
| Combined Characters (All Embeds) | `6,000` characters |
| Embed Title | `256` characters |
| Embed Description | `4,096` characters |
| Fields per Embed | `25` fields (`256` name / `1,024` value) |
| Footer / Author Name | `2,048` / `256` characters |
| Component Action Rows | `5` rows (`5` buttons/row or `1` select menu/row) |

---

## 📁 Project Structure

```text
discord-embed-studio/
├── index.html                  # App shell (zero-build, works over file:// and HTTPS)
├── run.bat                     # Windows quick launcher (Python HTTP server on :8765)
├── css/
│   ├── studio.css              # Studio dark UI, responsive grid, modals, syntax tokens
│   └── discord-preview.css     # Authentic Discord Dark/Onyx/Light & components styling
├── js/
│   ├── validators.js           # Discord API v10 payload builder & limit validator
│   ├── markdown.js             # XSS-safe Discord markdown & timestamp renderer
│   ├── templates.js            # 6 built-in starter templates & factory helpers
│   ├── exporters.js            # JSON, discord.py, discord.js, and cURL generators
│   ├── webhook.js              # Discord Webhook POST / GET / PATCH integration
│   ├── storage.js              # Draft autosave, named presets, JSON import & URL sharing
│   └── app.js                  # State management, UI rendering & event handling
└── .github/workflows/pages.yml # Automated GitHub Pages deployment
```

---

## 📄 License

Released under the [MIT License](LICENSE).
