# EventOS v10 — Ticketing and Registration linkage QA checklist

## Shared UI system

- [ ] Ticketing & Monetization uses the same AppHeader, workspace tabs, table card, toolbar, contextual rail card, overview card, buttons, status pills, form controls and overlay-modal shell as Registration.
- [ ] Payment gateway active state uses the common table-card and metric-card treatment rather than a one-off visual language.

## Asset save actions

- [ ] Create and save a ticket type: it appears in Tickets and the selected-item rail updates.
- [ ] Create and save a discount: it appears in Discounts and the selected-item rail updates.
- [ ] Create and save a pass: it appears in Passes and the selected-item rail updates.
- [ ] Connect a payment gateway: the Gateway tab shows the active provider and readiness metrics.
- [ ] Refresh during the same browser session: saved progress remains available.

## Tickets

- [ ] Create a paid ticket with limited inventory and waitlist.
- [ ] Create a free ticket with unlimited inventory.
- [ ] Ticket list shows price, inventory, usage and waitlist correctly.
- [ ] Selecting a ticket updates the right rail.
- [ ] Editing a ticket preserves claimed and waitlist counts.

## Discounts

- [ ] Create a discount and choose eligible ticket types.
- [ ] Discount list shows code, type, value, eligibility and usage.

## Passes

- [ ] Create a pass and choose linked ticket types.
- [ ] Pass list shows access scope, holders and entry rule.

## Gateway

- [ ] Connect a gateway and verify the common active-state component.
- [ ] Confirm that paid-form publishing redirects to gateway setup when no live gateway exists.

## Builder linkage

- [ ] Reset the session.
- [ ] Open Registration → Create form.
- [ ] Click Ticket type before creating any ticket.
- [ ] Confirm helper pop-up appears.
- [ ] Click Go to ticket creation.
- [ ] Confirm Tickets workspace opens with create-ticket overlay.
- [ ] Save a ticket.
- [ ] Confirm return to builder with Ticket type enabled.
- [ ] Add Ticket type question.
- [ ] Open Validation and select tickets.
- [ ] Enable Allow discount code.
- [ ] Preview: confirm the discount field appears below the ticket cards.

## Ticket selector preview

- [ ] Ticket cards span the form width rather than remaining inside a narrow grid cell.
- [ ] Desktop preview uses an adaptive grid with at least two ticket cards per row when width permits.
- [ ] Ticket cards show name, description, perks, price, remaining inventory and sold-out / waitlist state.
- [ ] Applying a configured eligible discount updates the ticket price.

## Validation-aware submit action

- [ ] Preview shows **Book your slot** when a Ticket type question is present.
- [ ] Preview shows **Submit registration** when no Ticket type question is present.
- [ ] Submit remains disabled until all mandatory inputs are complete and all validation rules pass.
- [ ] Selecting a ticket and completing mandatory profile fields enables Book your slot.
- [ ] Clicking the enabled button records a preview submission state.

## Regression

- [ ] Section and question focus toolbars still switch correctly.
- [ ] Validation and Condition drawers still overlay the workspace.
- [ ] Native date and time pickers still render in Preview.
- [ ] Custom listbox dropdowns still render above neighbouring fields.


## Sample walkthrough loaders — v11

- [ ] Reset the session and open Ticketing & Monetization → Discounts.
- [ ] Click **Load sample discount codes**.
- [ ] Confirm sample tickets are created automatically when needed.
- [ ] Confirm multiple realistic discount rows appear and the first row is selected in the right rail.
- [ ] Reset the session and open Ticketing & Monetization → Passes.
- [ ] Click **Load sample passes**.
- [ ] Confirm sample tickets are created automatically when needed.
- [ ] Confirm multiple realistic pass rows appear and the first row is selected in the right rail.


## v12 configuration and lifecycle QA

- [ ] Configure opens an overlay drawer without resizing the canvas.
- [ ] Primary identifier options come from current form questions.
- [ ] Success, failure, email confirmation, SMS confirmation and registration end date persist for the session.
- [ ] Publish stays disabled until configuration is saved and all publishing checks pass.
- [ ] Published builder always opens in Preview mode.
- [ ] Published Edit and Configure controls are disabled with the tooltip: Editing not allowed once published.
- [ ] Published state shows Pause responses and End registration window.
- [ ] Paused state shows Resume responses and End registration window.
- [ ] Closed state remains locked.
