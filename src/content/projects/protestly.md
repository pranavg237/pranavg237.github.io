---
title: Protestly
tagline: Property tax protests for homeowners in Denton County.
stack: [Python, Claude API, Playwright, Chrome MCP, nginx, Cloudflare Tunnel]
role: I started it and I am the property tax consultant
dates: Jun 2026 – Present
status: Live
links:
  live: https://theqntlabs.com
summary: I pull the appraisal data, build the evidence, file the protest and argue it at the hearing. If the tax bill does not go down, the homeowner pays nothing.
stats:
  - { value: $32K, label: saved on tax bills }
  - { value: '30', label: homeowners I represented at hearings }
  - { value: 100%, label: committed to a second year }
featured: true
order: 1
tone: protestly
---

## What it is

Every year, homeowners in Texas can protest what the county says their house is worth. Doing it yourself means finding evidence, filling out paperwork and going to a hearing. Protestly takes care of all of that for homeowners in Denton County.

There is nothing to pay upfront. I charge 25% of what I save the homeowner. If the protest does not lower the bill, they pay nothing.

It has been through one full protest season so far. You can get an estimate at [theqntlabs.com](https://theqntlabs.com).

## How it works

I built four Claude skills, one for each part of a protest:

- **DCP** pulls the property and the comparable homes from the Denton Central Appraisal District (DCAD).
- **Protest** puts together a 6-page evidence packet and files it on the county website.
- **Counter-Offer** compares what the county offers against the savings I expect, so I know whether to accept it or go to the hearing.
- **ARB Prep** gets me ready to argue the case in front of the Appraisal Review Board.

The data comes in through Chrome MCP, and Playwright does the filing, so I do not have to file each protest by hand.

I also designed a portal for clients. They sign up in three steps and can check where their protest is on a dashboard. I get an admin panel, and invoices go out automatically.

## The hard part

Getting the savings number right. Texas limits how much the taxable value of your main home can go up each year, so the market value and the value you pay taxes on can be two different numbers. Lowering the first one does not always lower the bill. If I ignored that, I would be promising people savings they would never see.

## Results

- I represented **30 homeowners** in online hearings.
- They saved **$32K** on their tax bills.
- I earned **$8K** in fees.
- **All 30** committed to a second year.

## What is next

I am working on my Texas real estate license and my TDLR property tax consultant license through Aceable. I am also expanding to Collin, Tarrant and Dallas counties.

I designed the system to handle 2,000+ clients. That is the goal, not where it is today.
