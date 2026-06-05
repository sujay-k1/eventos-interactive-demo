# EventOS Interactive Demo — v9 changes

## Ticketing & Monetization

- Added Tickets, Discounts, Passes and Payment gateway workspace tabs.
- Added persistent session state for ticketing objects.
- Added ticket, discount and pass creation / edit overlays.
- Added simulated provider-agnostic gateway connection.
- Added ticket list usage, inventory, waitlist and right-rail summaries.

## Registration form-builder linkage

- Disabled Ticket type toolbar item now opens a contextual helper.
- Helper CTA opens ticket creation and returns to the preserved builder draft after save.
- Ticket type questions support exposed-ticket configuration, discount-code toggle and sold-out behaviour.
- Preview renders ticket choices as polished selectable cards.
- Discounts can be applied in Preview when enabled.
- Ticket type can be used as a source field in conditional logic.


## v10
- Reused Registration UI primitives across Ticketing & Monetization surfaces.
- Fixed save binding for tickets, discounts, passes and payment gateway.
- Added adaptive, refined ticket-card grid in Preview.
- Fixed ticket validation persistence for Allow discount code.
- Added validation-aware Preview submit CTA: Book your slot when tickets exist.


## v11

- Added empty-state **Load sample discount codes** action.
- Added empty-state **Load sample passes** action.
- Sample discounts and passes include multiple realistic linked records.
- Loading linked sample assets seeds compatible ticket types automatically when needed.
- Exposed `EventOSDemo.seedDiscounts()` and `EventOSDemo.seedPasses()` console helpers.


## v12
- Added registration configuration drawer.
- Added primary identifier, success/failure messages, email/SMS confirmations and registration end date.
- Added publish-readiness checks and disabled Publish state.
- Locked published forms into interactive Preview mode.
- Added Pause responses, Resume responses and End registration window lifecycle controls.

## v13 — shell consistency and side-panel hierarchy

- Removed placeholder click interactions for areas outside the assignment scope.
- Updated Event Home setup rail to Event type, Venue, Agenda, Speakers, Sponsors, Stays and Badges.
- Made the Event Home right rail sticky with a flexible, scrollable setup card and a content-hugging Budgeting & approvals card.
- Added the Tech Summit 2024 context prefix to Registration and Ticketing & Monetization workspace headers.
- Regrouped registration acknowledgements, email copy, sender subtext, SMTP placeholder and SMS confirmation in Configuration.
- Moved AND / OR controls between conditional-logic rule cards to clarify rule hierarchy.
