# RASIKH Global Resources — Showcase Architecture

This folder documents the `/rasikh` single-page showcase housed cleanly inside the `aacexports` Next.js static-export repository.

## Route-Group Organization

```text
app/
├── layout.tsx                   # Minimal HTML/body shell + root globals.css
├── not-found.tsx                # Shared 404
├── (aac)/                       # Al Ahmad Continental (aacexports.in) — untouched URLs
│   ├── layout.tsx               # AAC header, footer, navbar, modal provider, Geist fonts
│   ├── page.tsx                 # /
│   ├── brandkit/                # /brandkit
│   ├── catalogs/                # /catalogs
│   ├── certificates/            # /certificates
│   ├── legal/                   # /legal/privacy, /legal/terms
│   └── verticals/               # /verticals/*
└── (rasikh)/                    # RASIKH Global Resources — isolated design & layout
    └── rasikh/
        ├── layout.tsx           # Bricolage Grotesque, Plus Jakarta Sans, JetBrains Mono + metadata
        ├── rasikh.css           # Scoped alabaster/sage/basalt tokens + drafting grid + reduced-motion
        └── page.tsx             # /rasikh

components/rasikh/               # Self-contained UI sections & motion primitives
lib/rasikh/data.ts               # Single source of truth for config, WhatsApp number, stones, stages
public/rasikh/                   # Optimized WebP visual assets (769 KB total)
```

## Updating Contact Details

Change `whatsappNumber` and `whatsappDisplay` inside `lib/rasikh/data.ts` (`RASIKH_CONFIG`). No server or webhook is used — this deploys cleanly as static HTML/CSS/JS on GitHub Pages.

## Visual Taste Source

All design tokens, typography, and reference direction live in the `rasikh` persona inside `loveit` (`personas/rasikh/`).

## Privacy & Incorporation Guardrail

Do **not** commit incorporation PDFs, PAN, Aadhaar, bank account numbers, DOBs, or residential addresses into this public repository. Until the Certificate of Incorporation is issued, keep the footer legal note accurate (`Name reserved (MCA) · Incorporation in progress`).
