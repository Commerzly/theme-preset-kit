# Custom checkout fields

Merchant-defined questions added to the checkout form — gift message, delivery
note, VAT number, preferred delivery time, and so on. Each answer **persists on
the order** and surfaces in the admin order detail, the printable invoice and the
CSV export. Fields flagged `flowToCourier` also feed the courier's delivery note.

This is **not** a layout/section feature — it mints real order data, so it lives
on its own (separate from `../templates/`).

## File shape

`sample-checkout-fields.json` is a list of field **definitions**:

```jsonc
{
  "key": "gift_message",        // stable slug, immutable once created
  "label": "Gift message",      // shown to the shopper + on the order
  "type": "textarea",           // text | textarea | select | checkbox | date
  "required": false,
  "placeholder": "…",
  "options": [                  // for type "select" only
    { "label": "Morning", "value": "morning" }
  ],
  "sortOrder": 0,               // order on the checkout form
  "active": true,               // show at checkout
  "flowToCourier": false        // include the answer in the courier note
}
```

## Field types

| Type | Renders as |
|------|------------|
| `text` | single-line input |
| `textarea` | multi-line input |
| `select` | dropdown (`options` required) |
| `checkbox` | yes/no checkbox |
| `date` | date picker |

## How it works end-to-end

1. **Define** — merchant adds fields in the dashboard (Online Shop → **Checkout
   settings**); a theme can ship defaults like `sample-checkout-fields.json`.
2. **Collect** — the storefront fetches the shop's active fields and renders them
   at checkout. Answers are submitted with the order.
3. **Persist** — saved as a self-describing snapshot on the order
   (`{ key, label, type, value }`). Absent ⇒ the order payload is unchanged.
4. **Surface** — shown in the admin order detail card, the invoice, the CSV
   export, and (when published on the confirmation page) the
   `order-confirmation.details` section.

## Authoring guidance

- Prefer the curated types over free-form where possible; keep the list short —
  every extra checkout field is friction.
- `key` is an append-only contract: never rename or reuse a key once orders carry
  it.
- Required fields are enforced server-side; the core order contract (products,
  phone, address) is independent and always wins.

Full reference: app 12 (`developer-doc`) → **Custom checkout fields**.
