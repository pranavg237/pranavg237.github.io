---
title: EarlyDMV
tagline: Gets you an earlier driver license appointment in Texas.
stack: [Claude Code, Stripe, nginx, Cloudflare Tunnel, GitHub Actions]
role: I started it and I run it
dates: Jun 2026 – Present
status: Live
links:
  live: https://earlydmv.com
summary: Driver license appointments in Texas are booked out for months, but people cancel all the time. EarlyDMV watches for those openings and moves you into an earlier one.
stats:
  - { value: 2 weeks, label: 'off the wait, on average' }
  - { value: '10', label: customers in the first 2 months }
  - { value: $0, label: spent on cloud hosting }
featured: true
order: 2
tone: earlydmv
---

## What it is

If you need a driver license appointment at the Texas DPS, the first open one can be months away. Spots open up when other people cancel, but you have to catch them. EarlyDMV does the watching and books you into an earlier one. It is a paid service, and you pay through Stripe.

## How I built it

I built it on my own using Claude Code. I also take care of the hosting, the payments, the legal pages and the marketing.

**Payments** go through Stripe, including Apple Pay. Emails to customers go out automatically.

**Hosting** is on my own Linux hardware behind a Cloudflare Tunnel, so I pay $0 for cloud hosting. There is more about that on the [hosting page](/projects/self-hosted-infra).

**Deploys** run automatically through GitHub Actions.

## What went wrong

**Payments.** Stripe sends the app a message when something happens with a payment, and those messages were getting blocked. Apple Pay also would not verify my domain. I debugged both on the live site with Claude Code.

**The first version.** This started out as SlotFinder. I rebuilt it and renamed it EarlyDMV.

## Results

- 10 customers in the first 2 months.
- They got in **2 weeks sooner** on average.
- $0 spent on cloud hosting.

## How I found customers

I posted on TikTok, Instagram and Facebook, put out printed flyers, and made an animated demo of the product. I also wrote the Terms of Service, Privacy Policy and Refund Policy myself.
