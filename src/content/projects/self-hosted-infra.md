---
title: Self-hosted web infrastructure
tagline: Both of my businesses run on hardware I own.
stack: [Linux, nginx, Cloudflare Tunnel, GitHub Actions, Claude Code]
role: I set it up and I run it
dates: Jun 2026 – Present
status: Live
summary: EarlyDMV and Protestly both run on my own Linux hardware behind a Cloudflare Tunnel, so I do not pay for hosting.
stats:
  - { value: '2', label: live sites }
  - { value: $0, label: spent on cloud hosting }
featured: true
order: 3
tone: infra
---

## What it is

[EarlyDMV](/projects/earlydmv) and [Protestly](/projects/protestly) are both live, and both run on hardware I own instead of a cloud provider. Hosting costs me $0.

## How it is set up

I set this up using Claude Code.

- **Cloudflare Tunnel** puts the sites on the internet without opening a port on my network.
- **nginx** handles TLS and sends each request to the right app.
- **GitHub Actions** deploys new versions automatically.

## The downside

If my hardware or my internet goes down, so do both sites. I am fine with that at this size. With thousands of clients I would move to something with a backup.
