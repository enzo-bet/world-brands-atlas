/* World Brands Atlas: drawings for entries with no free photo, picked from what the entry is. No real logos are drawn. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    tag: h => `<path d="M60 52l40-20h64v80h-64l-40-20z" fill="hsl(${h} 65% 55%)" stroke="hsl(${h} 50% 28%)" stroke-width="3" stroke-linejoin="round"/><circle cx="82" cy="72" r="6" fill="#1a1a1d"/><text x="132" y="82" text-anchor="middle" font-size="28" font-weight="800" fill="#fff" font-family="Georgia, serif">™</text>`,
    can: h => `<rect x="86" y="30" width="48" height="90" rx="8" fill="hsl(${h} 70% 50%)" stroke="hsl(${h} 50% 25%)" stroke-width="3"/><ellipse cx="110" cy="32" rx="24" ry="6" fill="#c9cfd6" stroke="#7d8a99" stroke-width="2"/><path d="M86 62h48M86 92h48" stroke="#fff" stroke-width="3" opacity=".7"/>`,
    bottle: h => `<path d="M100 22h20v22q14 8 14 24v50q0 6-6 6H92q-6 0-6-6V68q0-16 14-24z" fill="hsl(${h} 60% 45%)" fill-opacity=".85" stroke="hsl(${h} 50% 25%)" stroke-width="3"/><rect x="88" y="74" width="44" height="26" rx="3" fill="#f5f5f4"/>`,
    lipstick: h => `<rect x="94" y="78" width="32" height="44" rx="4" fill="#e8c15a" stroke="#9a7a1c" stroke-width="2"/><rect x="98" y="58" width="24" height="22" fill="#c9cfd6"/><path d="M100 58V38l20-12v32z" fill="hsl(${h % 30 + 340} 75% 50%)"/>`,
    tv: h => `<rect x="54" y="40" width="112" height="76" rx="10" fill="#2c2c34" stroke="#5b6370" stroke-width="3"/><rect x="64" y="50" width="92" height="56" rx="4" fill="hsl(${h} 60% 55%)"/><path d="M92 40l18-16 18 16" stroke="#5b6370" stroke-width="3" fill="none"/><circle cx="110" cy="78" r="12" fill="#fff" opacity=".85"/>`,
    cart: h => `<path d="M50 40h18l14 56h66l12-40H76" fill="none" stroke="hsl(${h} 60% 60%)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="90" cy="112" r="9" fill="hsl(${h} 60% 60%)"/><circle cx="140" cy="112" r="9" fill="hsl(${h} 60% 60%)"/><rect x="88" y="62" width="18" height="22" fill="#facc15"/><rect x="110" y="56" width="20" height="28" fill="#22c55e"/>`,
    bed: h => `<rect x="52" y="78" width="116" height="26" rx="4" fill="hsl(${h} 50% 50%)"/><rect x="52" y="56" width="10" height="62" fill="#7a5426"/><rect x="158" y="70" width="10" height="48" fill="#7a5426"/><rect x="66" y="64" width="34" height="16" rx="6" fill="#f5f5f4"/><path d="M60 40h100" stroke="#facc15" stroke-width="3"/>${[76, 96, 116, 136].map(x => `<path d="M${x} 34l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" fill="#facc15"/>`).join("")}`,
    plane: h => `<path d="M40 82l54-8 30-40h14l-14 38 46-6 10-14h10l-6 22 6 22h-10l-10-14-46-6 14 38h-14l-30-40-54-8z" fill="#f5f5f4" stroke="hsl(${h} 50% 40%)" stroke-width="2.5" stroke-linejoin="round"/><path d="M150 70l12 12" stroke="hsl(${h} 70% 55%)" stroke-width="4"/>`,
    tower: h => `<rect x="80" y="24" width="60" height="104" fill="hsl(${h} 25% 35%)"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${86 + (i % 3) * 18}" y="${32 + Math.floor(i / 3) * 22}" width="12" height="14" fill="#facc15" opacity=".8"/>`).join("")}<rect x="102" y="110" width="16" height="18" fill="#1a1a1d"/>`,
    star: h => `<path d="M110 26l12 28 30 3-23 20 7 30-26-16-26 16 7-30-23-20 30-3z" fill="hsl(${h} 75% 60%)" stroke="hsl(${h} 50% 30%)" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="66" r="4" fill="#1a1a1d"/><circle cx="120" cy="66" r="4" fill="#1a1a1d"/><path d="M100 80q10 8 20 0" stroke="#1a1a1d" stroke-width="3" fill="none"/>`,
    briefcase: h => `<rect x="58" y="52" width="104" height="66" rx="8" fill="hsl(${h % 40 + 15} 50% 35%)" stroke="#2c1a0c" stroke-width="3"/><path d="M92 52v-12h36v12" fill="none" stroke="#2c1a0c" stroke-width="5"/><path d="M58 78h104" stroke="#2c1a0c" stroke-width="3"/><rect x="102" y="72" width="16" height="12" rx="2" fill="#facc15"/>`
  };
  function pick(k, x) {
    const t = (String(x[0] || "") + " " + String(x[9] || "")).toLowerCase();
    if (k === "brand") return "tag";
    if (k === "food") return /beer|wine|water|cola|drink|juice|soda|vodka|whisk/.test(t) ? "bottle" : "can";
    if (k === "beauty") return "lipstick";
    if (k === "mascot") return /campaign|advert|slogan|commercial/.test(t) ? "tv" : "star";
    if (k === "retail") return "cart";
    if (k === "hotel") return "bed";
    if (k === "airline") return "plane";
    if (k === "company") return "tower";
    if (k === "founder") return "briefcase";
    return "tag";
  }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k, x)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#f5f5f4" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.BrandsArt = { draw, E };
})();