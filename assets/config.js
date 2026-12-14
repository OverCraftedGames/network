// Tebex public token (not the secret key).
window.STORE_CONFIG = {
  publicToken: "glu6-7aeeb7f0b19ddc0401583c67f46156c077510d45",
  // demo mode, ?demo / ?live override it
  forceDemo: false,
  // category slugs
  categories: {
    plus: "ocg-plus",
    ranks: "ranks",
    credits: "credits"
  },
  // TODO: switch to the proxy IP
  networkIp: "play.ocgames.xyz",
  discord: "https://discord.gg/ocg",
  // discord invite + server id (widget has to be on)
  discordInvite: "ocg",
  discordGuildId: "816007504961601597",
  studio: "https://ocgames.xyz",
  email: "contact@ocgames.xyz",
  // sale banner: shows between starts and ends; ?sale previews it any time.
  // tiers: spend tiers ("the more you grab"); with none, offer shows a flat deal instead.
  // gift: a free reward box (icon is a sprite id from layout.js, i-key by default).
  // tease: shown from tease.from until starts; its fields override the sale's (offer and gift
  // field by field). ?sale=tease previews it.
  sale: {
    enabled: true,
    show: { topbar: true, home: true, store: true },
    name: "Christmas Sale",
    headline: "20% off everything, plus a free plushie pack",
    starts: "2026-12-19T00:00:00-05:00",
    ends: "2027-01-02T00:00:00-05:00",
    link: "shop",
    tiers: [],
    offer: {
      off: 20,
      title: "Everything is 20% off",
      text: "OCG+, every rank and every Credits pack, all through Christmas and New Year."
    },
    note: "Discounts apply automatically at checkout. No code needed.",
    gift: {
      icon: "i-plush",
      title: "Free Christmas Plushies Pack",
      text: "Spend <b>$40</b> or more in one order and get the <b>Christmas Plushies Pack</b>: nine festive plushies, from <b>Juniper the Reindeer</b> to <b>Flurry the Snowman</b>.",
      claim: "Claim it in game with <code class=\"cmd\">/storerewards</code> on Survival."
    },
    thanks: "Every purchase keeps the network running. Merry Christmas, and thank you for supporting us!",
    tease: {
      from: "2026-12-14T00:00:00-05:00",
      headline: "20% off everything from Dec 19, and a free plushie pack right now",
      offer: { title: "Everything goes 20% off on Dec 19" },
      note: "Prices drop automatically when the sale starts. No code needed.",
      gift: { title: "Free Christmas Plushies Pack: on now" },
      button: "Shop now"
    }
  },
  checkoutTheme: "dark",
  checkoutColors: [
    { name: "primary", color: "#3afff5" },
    { name: "secondary", color: "#0a0f10" }
  ]
};
