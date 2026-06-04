# EventOS Ticketing & Monetization Workspace — Product Specification v1

## 1. Workspace role

The Ticketing & Monetization workspace manages the commercial and access layer of an event. It uses the same shell as the Registration workspace:

- persistent EventOS app header;
- workspace title;
- horizontal local tabs;
- wide operational canvas on the left;
- contextual asset card and overview widgets on the right.

### Local tabs

1. Tickets
2. Discounts
3. Passes
4. Payment gateway

The shell remains stable while the left list and right contextual card change with the active tab.

---

## 2. Core mental model

| Object | Definition |
|---|---|
| Ticket type | A registrant-facing offer that can be selected during registration. It may be free or paid and may have limited inventory. |
| Discount | A pricing rule or code that reduces the price of eligible ticket types. |
| Pass | The access entitlement issued to a person. A ticket type may issue one or more passes automatically. |
| Payment gateway | The connected payment provider used to collect payments for paid ticket types. |

A ticket is what the user chooses. A pass is what the participant receives as access permission.

---

## 3. Tickets tab

### 3.1 Left operational canvas

Show a list of ticket types with:

| Column | Purpose |
|---|---|
| Ticket name | Public-facing ticket name |
| Status | Draft, Active, Scheduled, Paused, Sold out, Waitlist active, Archived |
| Price | Free or amount + currency |
| Inventory | Unlimited or total quantity |
| Claimed | Number selected / purchased |
| Remaining | Remaining inventory |
| Usage | Claimed / inventory progress |
| Waitlist | Disabled, Enabled, or participant count |
| Registration link | Whether exposed in the registration form |
| Actions | Edit, duplicate, pause, archive |

Toolbar:
- Search tickets
- Filter
- Create ticket type
- Columns
- Export

### 3.2 Right contextual card

When no ticket exists:
- title: Ticket types
- status: Not created
- supporting copy
- CTA: Create ticket type

When a ticket row is selected:
- ticket name
- lifecycle status
- price
- inventory summary
- claimed / remaining
- waitlist summary
- registration-form usage summary
- actions: Edit, Duplicate, Pause / Resume, Archive

Overview widgets:
- total ticket types
- claimed tickets
- revenue
- remaining capacity
- waitlist count

### 3.3 Ticket-type creation form

Open as an overlay drawer or modal without resizing the underlying list.

#### Required fields

| Field | Type | Notes |
|---|---|---|
| Ticket name | Text | Public-facing label |
| Description | Long text | Public-facing explanation |
| Perks | Repeatable text list | Displayed in ticket selector |
| Price mode | Free / Paid | Controls amount and gateway requirements |
| Amount | Currency amount | Visible only for Paid |
| Currency | Dropdown | Required for Paid |
| Inventory mode | Unlimited / Limited | Controls quantity |
| Number of tickets | Number | Required when Limited |
| Waitlist | Checkbox | Available when inventory is Limited |
| Visibility | Public / Hidden / Invite-only | Controls registration exposure |
| Status | Draft / Active | Initial publish state |

#### Recommended v1 optional fields

| Field | Type | Notes |
|---|---|---|
| Sales window | Date-time range | Optional scheduled availability |
| Linked pass | Dropdown | Pass issued after successful registration |
| Taxes included | Checkbox | Useful where applicable |

#### Behaviour rules

- Free tickets do not require a payment gateway.
- Paid tickets can be created before a gateway is connected.
- Publishing a registration flow that contains paid tickets requires an active payment gateway.
- Limited tickets can enable a waitlist.
- Sold-out tickets with waitlist enabled remain visible with a Join waitlist state.
- Sold-out tickets without waitlist become unavailable.

---

## 4. Discounts tab

### 4.1 Purpose

Discounts are reusable pricing rules applied to eligible paid tickets. Ticket selection in the registration form may optionally expose a discount-code input.

### 4.2 Left operational canvas

Show:

| Column | Purpose |
|---|---|
| Discount name | Internal label |
| Code | Participant-entered code or Automatic |
| Type | Percentage / Fixed amount |
| Value | Amount or percentage |
| Applies to | Eligible ticket types |
| Usage | Redeemed / limit |
| Validity | Scheduled date range |
| Status | Draft, Scheduled, Active, Exhausted, Expired, Paused |
| Actions | Edit, duplicate, pause, archive |

Toolbar:
- Search discounts
- Filter
- Create discount
- Export

### 4.3 Right contextual card

When empty:
- title: Discounts
- status: Not created
- CTA: Create discount

When selected:
- name and code
- status
- type and value
- eligible tickets
- usage summary
- validity range
- actions: Edit, Duplicate, Pause / Resume, Archive

Overview:
- active discounts
- redemptions
- discounted revenue
- upcoming expiries

### 4.4 Discount creation form

| Field | Type | Notes |
|---|---|---|
| Discount name | Text | Internal label |
| Discount mode | Code / Automatic | v1 can default to Code |
| Code | Text | Required for code-based discount |
| Description | Long text | Optional admin note |
| Discount type | Percentage / Fixed amount | Required |
| Value | Number | Required |
| Currency | Dropdown | Required for fixed amount |
| Eligible ticket types | Multi-select | Required |
| Start date and time | Native picker | Optional |
| End date and time | Native picker | Optional |
| Total usage limit | Number or unlimited | Optional |
| Per-person usage limit | Number | Defaults to 1 |
| Minimum purchase amount | Currency amount | Optional |
| Stackability | Checkbox | Default off |
| Status | Draft / Active | Initial state |

### 4.5 Behaviour rules

- A discount code is not shown in the registration preview unless the Ticket type question allows discounts.
- The discount engine validates ticket eligibility, active dates and remaining usage.
- Expired or exhausted discounts remain visible in the admin list but cannot be redeemed.
- Only one discount should apply by default in v1 unless stackability is deliberately enabled.

---

## 5. Passes tab

### 5.1 Purpose

Passes define access entitlements issued after registration. They are not the same as ticket types. A ticket can issue a pass automatically; a pass can also be assigned manually.

Examples:
- All-access pass
- Day 1 pass
- Workshop pass
- VIP lounge pass
- Exhibitor staff pass

### 5.2 Left operational canvas

Show:

| Column | Purpose |
|---|---|
| Pass name | Access entitlement name |
| Status | Draft, Active, Scheduled, Expired, Archived |
| Access scope | Entire event, days, sessions, zones, experiences |
| Linked ticket types | Ticket types that issue this pass |
| Holders | Number issued |
| Entry rule | Unlimited or limited scans |
| Validity | Date-time range |
| Actions | Edit, duplicate, archive |

Toolbar:
- Search passes
- Filter
- Create pass
- Export

### 5.3 Right contextual card

When empty:
- title: Passes
- status: Not created
- CTA: Create pass

When selected:
- pass name
- lifecycle status
- access scope
- validity
- linked ticket types
- holders
- actions: Edit, Duplicate, Archive

Overview:
- total passes
- issued passes
- linked ticket types
- expiring passes

### 5.4 Pass creation form

| Field | Type | Notes |
|---|---|---|
| Pass name | Text | Public / operational name |
| Description | Long text | Optional |
| Access scope | Multi-select | Entire event, selected days, sessions, zones, experiences |
| Valid from | Date-time picker | Optional |
| Valid until | Date-time picker | Optional |
| Entry rule | Unlimited / Limited | Controls scans / entries |
| Entry count | Number | Required when limited |
| Linked ticket types | Multi-select | Tickets that issue the pass |
| Assignment mode | Automatic / Manual / Both | Default Both |
| Transferable | Checkbox | Default off |
| Badge label | Text | Optional onsite label |
| Status | Draft / Active | Initial state |

### 5.5 Behaviour rules

- A ticket type may issue one or more passes.
- Manual assignment is allowed when configured.
- Access validation belongs to onsite operations later; this workspace defines the entitlement.
- Passes should not appear as a separate registration question in v1.

---

## 6. Payment gateway tab

### 6.1 Left operational canvas

Show connected gateway configuration and payment readiness.

States:
- Not connected
- Connection in progress
- Active
- Verification required
- Error
- Disconnected

### 6.2 Right contextual card

When not connected:
- title: Payment gateway
- supporting copy
- CTA: Connect gateway

When active:
- provider
- environment: Test / Live
- settlement currency
- supported methods
- last sync
- actions: Manage, Disconnect

Overview:
- paid-ticket readiness
- transactions
- revenue
- refunds
- failed payments

### 6.3 Behaviour rules

- The workspace remains provider-agnostic.
- Gateway connection is optional for free events.
- Paid registration flows can be designed and previewed before gateway activation.
- Publishing a paid registration flow requires an active live gateway.

---

## 7. Registration form-builder linkage

### 7.1 Adding a Ticket type question

In the form-builder default toolbar:

- Ticket type remains visible.
- If no ticket type exists, it is disabled.
- Clicking the disabled control opens a helper pop-up:
  - title: Ticket types are not configured yet
  - body: Create ticket types before adding ticket selection to your form.
  - CTA: Go to ticket creation
  - secondary action: Cancel

CTA behaviour:
- preserve the current form-builder draft in session;
- navigate directly to Ticketing & Monetization → Tickets;
- open the ticket-type creation form;
- retain a return path to the builder.

Suggested route:
`?state=ticketing-ticket-create&return=builder`

After at least one ticket exists:
- Ticket type becomes enabled in the form-builder toolbar.
- The user can add one Ticket type question.

### 7.2 Ticket-type question configuration

The selected Ticket type question toolbar supports:
- Mandatory checkbox
- Helper-text checkbox
- Validation
- Condition
- Move up
- Move down
- Remove

The Ticket type validation drawer supports only:
1. Ticket types shown in this question
   - checkbox list of configured ticket types
   - show ticket name, price, remaining inventory and waitlist state
2. Allow discount code
   - checkbox
3. Sold-out behaviour
   - unavailable
   - show waitlist when enabled

V1 recommendation:
- one ticket selection per registrant;
- do not add multi-ticket purchase complexity yet.

### 7.3 Conditional logic

Once a Ticket type question exists, it is available as a source field in the Condition drawer.

Operators:
- is
- is not
- is any of
- is none of

Values:
- configured ticket types exposed by the question

Example:
`IF Ticket type is VIP Pass THEN show Dietary preferences`

### 7.4 Interactive preview UI

Render ticket choices as modern selectable cards, not a dropdown.

Each card shows:
- ticket name
- description
- perks
- amount and currency or Free
- availability
- remaining quantity when limited
- waitlist state when applicable
- selected state

Interaction:
- radio-card selection for v1;
- unavailable ticket visually disabled;
- sold-out + waitlist enabled shows Join waitlist;
- discount-code input appears beneath the cards only when enabled in validation;
- successful discount shows adjusted amount and original amount struck through.

Visual direction:
- pristine, modern, low-noise;
- EventOS rounded surfaces and subtle tinted accents;
- clear selected border and selection indicator;
- restrained status badges.

---

## 8. Static demo URL-state plan

Recommended deterministic routes:

### Ticketing workspace
- `?state=ticketing-tickets-empty`
- `?state=ticketing-ticket-create`
- `?state=ticketing-tickets-populated`
- `?state=ticketing-ticket-edit`
- `?state=ticketing-ticket-sold-out`
- `?state=ticketing-waitlist-active`
- `?state=ticketing-discounts-empty`
- `?state=ticketing-discount-create`
- `?state=ticketing-discounts-populated`
- `?state=ticketing-passes-empty`
- `?state=ticketing-pass-create`
- `?state=ticketing-passes-populated`
- `?state=ticketing-gateway-empty`
- `?state=ticketing-gateway-active`

### Registration linkage
- `?state=builder-ticket-disabled`
- `?state=builder-ticket-configured`
- `?state=builder-ticket-validation`
- `?state=builder-ticket-preview`
- `?state=builder-ticket-preview-discount`

---

## 9. Implementation sequence

1. Lock Tickets tab shell, empty and populated states.
2. Implement ticket create / edit flow.
3. Implement disabled builder Ticket type CTA and return path.
4. Enable Ticket type question and validation drawer.
5. Implement ticket-card preview and discount-code toggle.
6. Add Discounts workspace.
7. Add Passes workspace.
8. Add Payment gateway readiness states.
