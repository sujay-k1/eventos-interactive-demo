# EventOS v9 — Figma capture guide

Run the demo locally and open:

```text
http://localhost:8000/states.html
```

Each `?state=` URL creates a deterministic screen suitable for screenshot capture or webpage-to-Figma import.

Recommended ticketing capture frames:

```text
?state=ticketing-tickets-empty
?state=ticketing-ticket-create
?state=ticketing-tickets-populated
?state=ticketing-discounts-empty
?state=ticketing-discount-create
?state=ticketing-discounts-populated
?state=ticketing-passes-empty
?state=ticketing-pass-create
?state=ticketing-passes-populated
?state=ticketing-gateway-empty
?state=ticketing-gateway-active
?state=builder-ticket-disabled
?state=builder-ticket-validation
?state=builder-ticket-preview
?state=builder-ticket-preview-discount
```

For a webpage-to-Figma plugin, capture a desktop viewport around 1440×1100 or larger. For overlays, use the specific create or validation state routes rather than opening them manually before capture.
