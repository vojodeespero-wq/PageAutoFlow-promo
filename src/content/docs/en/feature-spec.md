---
title: "Feature & Architecture Spec"
description: "Technical overview of local OCR, 2-stage layout analysis, browser automation, and origin metadata."
---

## Core Architecture

- **Browser Automation**: Supports Chrome / Edge via CDP and Mozilla Firefox via WebDriver BiDi in background mode, surfacing the window only when manual login (2FA / CAPTCHA) is required.
- **Screen Capture**: Win32 window capture with diff detection, `SetWindowDisplayAffinity` protection detection, and 8K resolution pre-check.
- **Local OCR & 2-Stage Layout Analysis**: Extracts headings, paragraphs, speaker labels, horizontal tables, cropped figure images, and QR code links locally.
- **Output Builders**: Generates Markdown, Searchable PDF (JPEG quality 92), lightweight A4 Typeset PDF, and EPUB 3.0 (Reflowable / Fixed-Layout).
- **Traceability**: Embeds device ID, plaintext PC name, timestamp, simple shared-salt signature, and zero-width steganography.
