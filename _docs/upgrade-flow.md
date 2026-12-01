# Upgrade (sell-to-buy) lead flow

> Not published (`_docs/`). Covers website leads from mathewmoveshomes.com/buy/ who own a home: "Upgrading my home", or anyone who answers "Yes" or "Not sure" to *Do you own a home you'll need to sell?*

## How it works

```
/buy/ quiz → owns a home? → asks for current home address (optional)
          → Web3Forms email: "<HOT|WARM|Nurture> Buyer Lead — Upgrading · $… · … · ALSO SELLING|MAYBE SELLING"
          → copy in the Buyer Leads Google Sheet
          → thank-you screen shows "Selling to buy?" + instant home value link
hourly import (7am–9pm ET) → BoomTown: ONE lead, assigned to Mathew as BUYER *and* SELLER
                           → email to Khristi
                           → Gmail label "Website Lead Imported"
                           → phone notification
```

## BoomTown settings the import uses

| Field | Value |
|---|---|
| Source | Other Website |
| Buyer / Seller assignment | Current User / Current User when they own a home. Plain buyers: Current User / No Assignment |
| Buyer category = seller category | from the timeline: 0–3 mo **hot**, 3–6 **qualify**, 6–12+ **nurture** |
| Address | their current home address, if given |
| Notes | every quiz answer + the follow-up plan below |

## Action plan: "Upgrade – Buy + Sell"

Create it in BoomTown under Action Plans, in your account and Khristi's. **[First Name]** = BoomTown's first-name merge field. **[Address]** = their current home.

| Day | Type | Content |
|---|---|---|
| 0 | Text | Hi [First Name], it's Mathew Smith. Got your upgrade plan request! First step is a quick look at what your current home is worth so we know exactly what it buys you. Is a 10-minute call today or tomorrow OK? |
| 0 | Call to-do | Call within 1 hour. Confirm the current home address, timeline, and whether they can buy before selling. |
| 0 | To-do | Run a CMA on [Address] (or pull the Instahomeprice estimate) and send it within 24 hours. |
| 1 | Email | Subject: What your home is worth + what it buys you. CMA range, estimated net proceeds after costs, and 3 homes in their target range. |
| 2 | Call to-do | Walk through options: **buy first** (bridge loan / HELOC / cash), **sell first** (rent-back or lease-back), or **sell contingent**. Offer a lender intro for the buy side. |
| 3 | Text | Hi [First Name], did you get a chance to look at the value estimate? Happy to stop by and give you an exact number. A 20-minute walk-through is all it takes. |
| 5 | To-do | Book a listing appointment at [Address]. |
| 7 | Email | Subject: Your buy-and-sell timeline. Simple calendar: prep and list, go under contract, close on both with matched dates. |
| 10 | Call to-do | Follow up on the listing appointment and the lender pre-approval. |
| 14 | Text | New listings in your range this week. Want me to set up showings while we get your home ready? |
| 21 | Call to-do | Re-qualify. If the timeline slipped, move both categories to **nurture**. |
| Every 30 days | Email | Market update: what homes like theirs sold for nearby + new listings in their target range. |

**MAYBE SELLING** leads (answered "Not sure"): same plan, but lead with the value estimate ("Whether or not you sell, here's what your home is worth today").

## Talking points for the options call
- **Buy first:** works when they have cash, a HELOC, or qualify for both payments for a short overlap. Least stressful move.
- **Sell first:** strongest negotiating position on the sale. Negotiate a rent-back so they aren't forced to move twice.
- **Contingent offer:** buy subject to the sale of their home. Weaker in a competitive market, fine on homes with longer days on market.
- Always get the lender involved before choosing.
