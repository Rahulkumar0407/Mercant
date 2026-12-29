// Story copy for /preview/mercant-immersive.
// Keep this as the single source of truth for visible copy so sections stay
// consistent and the policy demo labels never drift from the narrative.

export const STORY = {
  brand: "Mercant",
  nav: [
    { label: "The messy way", href: "#chaos" },
    { label: "For businesses", href: "#business" },
    { label: "For shoppers", href: "#shoppers" },
    { label: "The journey", href: "#journey" },
    { label: "Trust", href: "#trust" },
  ],
  hero: {
    eyebrow: "Commerce with a thread of trust",
    titleLine1: "A new way to buy.",
    titleLine2: "A better way to sell.",
    body:
      "Mercant’s AI matches a shopper’s intent with a merchant’s relevant offer—then checks the spending rules before checkout.",
    primaryCta: "See the journey",
    secondaryCta: "Try a demo",
    request: "A warm light for late reading.",
    response: "Found a fitting offer.",
  },
  chaos: {
    eyebrow: "The old way is a lot of work",
    title: "From a messy search to a simple ask.",
    body:
      "Five tabs, three comparisons, a cart that asks if you are sure. Mercant turns all of that into one sentence.",
    ask: "Get me a desk setup under ₹5,000.",
    result: "Matched, checked and ready.",
    tasks: [
      { label: "Search", icon: "search" },
      { label: "Compare", icon: "compare" },
      { label: "Check prices", icon: "price" },
      { label: "Add to cart", icon: "cart" },
      { label: "Checkout", icon: "card" },
    ],
  },
  business: {
    eyebrow: "For businesses",
    title: "Turn one request into a better order.",
    body:
      "A shopper asks for one thing. Mercant spots what makes it work — and checks your profit rule before it suggests anything.",
    ask: "I need a warm desk lamp for late-night reading.",
    addLabel: "Add the matching stand",
    removeLabel: "Keep the lamp alone",
    totalLabel: "Order total",
    marginLabel: "Blended margin",
    ruleLabel: "Profit rule",
    note: "Illustrative shop window. Live Policy Gate check. No real charge.",
  },
  shopper: {
    eyebrow: "For shoppers",
    title: "Buy with control, not a blank cheque.",
    body:
      "You set the limit and the expiry. Mercant can shop, compare and suggest inside that boundary — and never a rupee beyond it.",
    orderLabel: "Sample order",
    dialLabel: "Spending limit",
    activeLabel: "Active pass",
    expiredLabel: "Let it expire",
    approved: "Cleared to checkout",
    stopped: "Stopped — over your limit",
    expired: "Expired — permission timed out",
    note: "Illustrative policy check. No payment is processed here.",
  },
  journey: {
    eyebrow: "The Mercant journey",
    title: "Four steps. One continuous thread.",
    body:
      "Each step reveals its own object as you scroll. Without animation, the four steps still read top to bottom.",
    steps: [
      { title: "Ask.", note: "Say what you need in your own words. Set a limit, if you like.", badge: "Request", object: "message" },
      { title: "Recommend.", note: "Mercant finds the right thing — and the thing that makes it better.", badge: "Offer", object: "bag" },
      { title: "Check.", note: "Prices, profit, limit and expiry — every rule is checked before money moves.", badge: "Checked", object: "gate" },
      { title: "Complete.", note: "A clear yes, a signed record, and a receipt you can actually read.", badge: "Recorded", object: "receipt" },
    ],
  },
  trust: {
    eyebrow: "Trust, built in",
    title: "Built for trust on both sides.",
    body:
      "The shopper stays in control. The business keeps its margin. Both get a record.",
    pillars: [
      { title: "Spending limits", text: "You can't spend past your cap." },
      { title: "Verified prices", text: "The price is re-fetched from the store." },
      { title: "Profit rules", text: "The store's minimum margin is checked." },
      { title: "Purchase records", text: "Every outcome leaves a receipt." },
    ],
    triggers: [
      { id: "over_limit", label: "Push past the cap" },
      { id: "price_changed", label: "Change a price" },
      { id: "thin_margin", label: "Thin the margin" },
      { id: "expired_pass", label: "Let the pass expire" },
    ],
  },
  finale: {
    shopperTitle: "Shop with confidence.",
    shopperBody: "Set your limit. Let Mercant handle the rest.",
    shopperCta: "Try as a shopper",
    merchantTitle: "Sell to AI buyers.",
    merchantBody: "Turn more requests into better orders.",
    merchantCta: "Set up your store",
  },
  footer: {
    line: "Commerce with a conscience — powered by a policy gate.",
    copyright: "© 2026 Mercant · Razorpay test mode",
  },
} as const;
