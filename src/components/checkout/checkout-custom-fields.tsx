"use client";

// =============================================================================
// KIT SHIM — checkout custom fields
//
// app-03 owns the real implementation at the SAME specifier
// (`@/components/checkout/checkout-custom-fields`): it fetches the shop's active
// custom checkout fields and writes entered values into the
// checkout-custom-fields store that the checkout container reads when it builds
// the order payload. That module depends on app-03's api client and stores,
// neither of which exists in this kit, so the kit ships this minimal
// stand-in with the SAME default-exported component name and the SAME (empty)
// props, purely so `checkout/checkout-design.tsx` type-checks and previews.
//
// It renders nothing — exactly what the real component does on a shop with no
// active custom fields — so the kit preview matches the common case. Do NOT
// import this from a theme component by relative path; always use the
// `@/components/checkout/checkout-custom-fields` specifier so the real module
// wins at integration.
// =============================================================================

export default function CheckoutCustomFields() {
  return null;
}
