# EventOS Interactive Demo v13

Static HTML/CSS/JavaScript prototype for the EventOS assignment. No dependencies or build step are required.

## Run

```bash
cd eventos-interactive-demo-v13
python3 -m http.server 8000
```

Open:

```text
http://localhost:8000
```

On macOS, you can also double-click `start_demo.command`.

Extract this ZIP into a new folder rather than merging it into an older prototype directory.

## New in v9: Ticketing & Monetization

Click **Ticketing & Monetization** from Event Home. The workspace uses the same shell as Registration and includes four tabs:

- Tickets
- Discounts
- Passes
- Payment gateway

### Tickets

- Empty and populated list states
- Search, filter, columns and export controls
- Create and edit ticket type overlay
- Name, description, perks, free / paid mode, amount, currency, unlimited / limited inventory, waitlist, visibility and status
- Usage, remaining inventory, waitlist count and registration-link summaries
- Sample tickets button for walkthroughs

### Discounts

- Empty and populated states
- Create and edit discount overlay
- Code, percentage / fixed amount, eligible tickets, usage limit and stackability

### Passes

- Empty and populated states
- Create and edit pass overlay
- Access scope, linked tickets, entry rule and transferability

### Payment gateway

- Empty and active states
- Provider-agnostic connection overlay
- Live / test environment and settlement-currency summary

## Ticketing ↔ form-builder linkage

The form-builder Ticket type toolbar control stays visible but disabled until at least one ticket type exists.

Clicking it opens a helper pop-up. **Go to ticket creation**:

1. preserves the builder draft in the browser session;
2. opens Ticketing & Monetization → Tickets;
3. opens ticket creation immediately;
4. returns to the form builder after saving the first ticket.

After a ticket exists, the Ticket type question supports:

- configured-ticket selection in Validation;
- Allow discount code;
- sold-out / waitlist behaviour;
- ticket-aware values in conditional logic;
- a modern card-based selector in interactive Preview.

## Useful URLs

Open the complete capture gallery:

```text
http://localhost:8000/states.html
```

Examples:

```text
http://localhost:8000/?state=ticketing-tickets-empty
http://localhost:8000/?state=ticketing-ticket-create
http://localhost:8000/?state=ticketing-tickets-populated
http://localhost:8000/?state=ticketing-discounts-populated
http://localhost:8000/?state=ticketing-passes-populated
http://localhost:8000/?state=ticketing-gateway-active
http://localhost:8000/?state=builder-ticket-disabled
http://localhost:8000/?state=builder-ticket-validation
http://localhost:8000/?state=builder-ticket-preview
http://localhost:8000/?state=builder-ticket-preview-discount
```

## Session persistence

The base URL stores progress in browser `sessionStorage`, so the workflow survives refreshes within the same browser session.

To reset manually, open the browser console and run:

```js
EventOSDemo.reset()
```

To seed ticket types from the console:

```js
EventOSDemo.seedTicketing()
```

## Existing form-builder behaviour retained

- explicit default, section and question focus states;
- reliable switching between sections and questions;
- configurable insertion target for new questions;
- native date and time pickers in Preview;
- custom EventOS dropdown overlays;
- inline blur-triggered validation;
- overlay Validation, Condition and Rearrange drawers;
- named preset lists;
- multiple AND / OR conditions;
- URL-addressable deterministic states for Figma capture.


## New in v10: ticketing workflow consistency and preview completion

- Ticket, discount, pass and gateway save actions now persist and return to their workspace lists.
- Ticketing reuses the same EventOS list, table, rail, modal, input, button and status components as Registration.
- Ticket choices use an adaptive card grid with at least two columns on desktop where width allows.
- Ticket validation persists the **Allow discount code** option into Preview.
- Preview includes a validation-aware submit action. It is labelled **Book your slot** when a ticket question exists and remains disabled until mandatory fields and validation rules are satisfied.


## New in v11: sample discounts and passes

The empty **Discounts** and **Passes** tabs now include walkthrough shortcuts that mirror the sample-ticket option:

- **Load sample discount codes** adds realistic active codes with eligibility, usage and validity data.
- **Load sample passes** adds realistic access entitlements with linked ticket types, holders and entry rules.
- If ticket types do not exist yet, either action adds compatible sample ticket types first so the linked data remains coherent.

Console helpers are also available:

```js
EventOSDemo.seedDiscounts()
EventOSDemo.seedPasses()
```


## v12 registration configuration

The form builder now includes a Registration configuration drawer. Set a primary identifier, registration end date, success and failure messages, and optional email or SMS confirmations. Publish remains disabled until configuration is saved and form rules are conflict-free. After publishing, the builder is locked in Preview mode, with Pause responses and End registration window controls.

Capture routes:

- `?state=builder-configure`
- `?state=builder-configure-ready`
- `?state=builder-published`
- `?state=builder-paused`
- `?state=builder-closed`


## v13 shell and drawer refinements

- Out-of-scope placeholder interactions have been removed.
- Event Home uses a fixed right rail with seven setup items and a content-hugging Budgeting & approvals card.
- Registration and Ticketing & Monetization headings include the event context.
- Configuration acknowledgement fields and conditional-logic joins use the refined hierarchy.
