/**
 * DopaminePaper — Product Preview Modals & Image Lightbox
 */
const PRODUCTS = {
  focusflow: {
    id: "focusflow",
    title: "FocusFlow: Daily ADHD Budget & Focus Planner",
    niche: "ADHD Finance & Productivity",
    price: 14.00,
    oldPrice: 28.00,
    checkoutUrl: "https://app.lava.top/en/products/42b94dd4-4300-4831-aa43-298809c866a6/fabb2c1d-b31e-41b4-a081-af3225bf2673?currency=USD",
    cover: "/assets/previews/focusflow/cover_blush.png",
    description: "A gentle, zero-friction planner engineered for neurodivergent adults. Designed around dopamine loops, impulse delay buffers, and forgiving zero-guilt resets without tedious spreadsheet formulas.",
    features: [
      "Daily Priority & Focus Matrix with dopamine checkpoints",
      "Impulse spending delay buffer worksheet (48-hour cool-off)",
      "Low-friction weekly overview & bill anxiety checklist",
      "Includes 4 color themes: Blush Rose, Neutral Sand, Champagne, Dark Slate",
      "Formats: US Letter & A4 High-Res Vector PDFs"
    ],
    previews: [
      { src: "/assets/previews/focusflow/page_3.png", title: "Daily Focus & Priority Tracker" },
      { src: "/assets/previews/focusflow/page_4.png", title: "Brain Dump & Dopamine Menu" },
      { src: "/assets/previews/focusflow/page_5.png", title: "Weekly Low-Friction Budget" },
      { src: "/assets/previews/focusflow/page_9.png", title: "Dopamine Rewards & Goal Map" },
      { src: "/assets/previews/focusflow/page_10.png", title: "Financial Calm Checklist" }
    ]
  },
  neuroplanner: {
    id: "neuroplanner",
    title: "NeuroPlanner: The Ultimate ADHD Life System",
    niche: "Executive Function & Habits",
    price: 15.00,
    oldPrice: 30.00,
    checkoutUrl: "https://app.lava.top/en/products/8b62deaf-9116-4a97-9086-5152a6818fb2/9ed41be2-1b97-4552-bac8-d5f3ddae5747?currency=USD",
    cover: "/assets/previews/neuroplanner/cover_sage.png",
    description: "Master executive functioning and conquer paralysis. Comprehensive habit tracker matrices, daily routine blueprints, and generous brain dump dot grids designed for ADHD minds.",
    features: [
      "Forgiving habit tracker with zero backlog guilt",
      "Energy-level daily timeline & routine optimizer",
      "Executive dysfunction reset protocol worksheet",
      "Includes 4 calming color palettes: Calm Sage, Blush Rose, Neutral Sand, Dark Slate",
      "Formats: US Letter & A4 PDFs"
    ],
    previews: [
      { src: "/assets/previews/neuroplanner/page_2.png", title: "Habit Tracker Matrix" },
      { src: "/assets/previews/neuroplanner/page_3.png", title: "Daily Executive Routine" },
      { src: "/assets/previews/neuroplanner/page_4.png", title: "Energy Level Flowchart" },
      { src: "/assets/previews/neuroplanner/page_5.png", title: "Brain Dump Dot Grid" }
    ]
  },
  bundle: {
    id: "bundle",
    title: "The Complete ADHD Master Bundle (FocusFlow + NeuroPlanner)",
    niche: "2-in-1 Complete Suite",
    price: 22.00,
    oldPrice: 44.00,
    checkoutUrl: "https://app.lava.top/en/products/1df69115-aca1-42ce-8df9-7d4c593bbeec/811e241d-9b35-4722-b168-be48c21e141b?currency=USD",
    cover: "/assets/previews/focusflow/cover_dark.png",
    description: "Everything you need for ADHD executive functioning, calm routines, and financial peace of mind. Combines both bestselling FocusFlow and NeuroPlanner systems with maximum savings.",
    features: [
      "Includes both FocusFlow & NeuroPlanner full collections (20 worksheets)",
      "All 5 aesthetic colorways across both systems (Calm Sage, Champagne, Blush, Neutral Sand, Dark Slate)",
      "Instant savings of $22 vs. purchasing individually",
      "Printable PDFs + GoodNotes / Notability tablet ready"
    ],
    previews: [
      { src: "/assets/previews/focusflow/cover_blush.png", title: "FocusFlow Collection (Blush Theme)" },
      { src: "/assets/previews/neuroplanner/cover_sage.png", title: "NeuroPlanner Collection (Sage Theme)" },
      { src: "/assets/previews/focusflow/page_3.png", title: "FocusFlow Daily Priority Tracker" },
      { src: "/assets/previews/neuroplanner/page_2.png", title: "NeuroPlanner Habit Matrix" }
    ]
  },
  holidaycalm: {
    id: "holidaycalm",
    title: "Holiday Calm: ADHD Christmas & New Year Survival Kit",
    niche: "Seasonal & Holiday Wellness",
    price: 12.00,
    oldPrice: 24.00,
    checkoutUrl: "https://app.lava.top/en/products/75886a52-ac8b-483a-973c-70fa19b44863/b02dba1b-5008-4f38-a983-80d637eaef85?currency=USD",
    cover: "/assets/previews/holiday-calm/cover.png",
    description: "An 8-page shame-free printable & GoodNotes survival kit designed for neurodivergent brains. Includes an ADHD Gift Budget & Impulse Guard, Holiday Dopamine Menu, Sensory Overload Exit Plan, Last-Minute Dec 23–24 Panic Rescue, and 2027 Zero-Guilt Reset.",
    features: [
      "8 comprehensive worksheets for holiday budgeting, sensory boundaries & New Year reset",
      "ADHD Gift Budget & 48-Hour Impulse Guard to stop panic shopping",
      "Holiday Dopamine Menu (Appetizers, Mains, Sides, Desserts)",
      "Sensory Overload & Social Battery Exit Plan with polite escape scripts",
      "December Brain Dump + Top-3 Focus and 'Not Doing This Year' parking lot",
      "Dec 23-24 Last-Minute Crisis Triage (zero-shipping gifts & dinner hacks)",
      "2027 Anti-Resolution Compass (More Of / Less Of / Keep As Is)",
      "January 1st Zero-Guilt Reset protocol",
      "US Letter & A4 Vector PDFs, GoodNotes & Notability ready"
    ],
    previews: [
      { src: "/assets/previews/holiday-calm/cover.png", title: "Page 1 — Cover & Quick Start Guide" },
      { src: "/assets/previews/holiday-calm/page_2.png", title: "Page 2 — ADHD Gift Budget & Impulse Guard" },
      { src: "/assets/previews/holiday-calm/page_3.png", title: "Page 3 — Holiday Dopamine Menu" },
      { src: "/assets/previews/holiday-calm/page_4.png", title: "Page 4 — Sensory Overload & Social Exit Plan" },
      { src: "/assets/previews/holiday-calm/page_5.png", title: "Page 5 — December Brain Dump & Top-3 Focus" },
      { src: "/assets/previews/holiday-calm/page_6.png", title: "Page 6 — Dec 23–24 Last-Minute Panic Rescue" },
      { src: "/assets/previews/holiday-calm/page_7.png", title: "Page 7 — 2027 Anti-Resolution Compass" },
      { src: "/assets/previews/holiday-calm/page_8.png", title: "Page 8 — January 1st Zero-Guilt Reset" }
    ]
  },
  christmasgames: {
    niche: "Family & Office Holiday Games",
    title: "Cozy Christmas Party Games & Trivia Pack (10 Pages)",
    price: 9.00,
    oldPrice: 18.00,
    checkoutUrl: "https://app.lava.top/en/products/dfb40db1-1c6e-45b6-8ffc-2bd3330f9c06?currency=USD",
    description: "Zero-prep entertainment for family Christmas dinners, office parties, and cozy game nights. Print as many copies as you need in crisp ink-friendly US Letter & A4 vector PDFs.",
    features: [
      "Game 1: Christmas Movie Emoji Pictionary (12 classic films)",
      "Game 2: Holiday Family Feud (5 festive survey prompts)",
      "Game 3: Finish the Carol Lyric (with 2x bonus round)",
      "Game 4 & 5: Holiday 5-Second Rule + 2x Scattergories",
      "Game 6: Who Knows the Holiday Host Best?",
      "Game 7: Kids Cozy Indoor Christmas Scavenger Hunt",
      "Game 8: Official White Elephant Fair Play Rules",
      "Complete Printable Answer Key & Score Leaderboard"
    ],
    previews: [
      { src: "/assets/previews/christmas-games/cover.png", title: "Page 1 — Pack Cover" },
      { src: "/assets/previews/christmas-games/page_2.png", title: "Page 2 — Emoji Movie Pictionary" },
      { src: "/assets/previews/christmas-games/page_3.png", title: "Page 3 — Holiday Family Feud" },
      { src: "/assets/previews/christmas-games/page_4.png", title: "Page 4 — Finish the Carol Lyric" },
      { src: "/assets/previews/christmas-games/page_5.png", title: "Page 5 — Holiday 5-Second Rule" },
      { src: "/assets/previews/christmas-games/page_6.png", title: "Page 6 — Holiday Scattergories" },
      { src: "/assets/previews/christmas-games/page_7.png", title: "Page 7 — Who Knows the Host?" },
      { src: "/assets/previews/christmas-games/page_8.png", title: "Page 8 — Kids Scavenger Hunt" },
      { src: "/assets/previews/christmas-games/page_9.png", title: "Page 9 — White Elephant Rules" },
      { src: "/assets/previews/christmas-games/page_10.png", title: "Page 10 — Full Answer Key" }
    ]
  },
  christmashost: {
    niche: "Christmas Dinner & Hosting System",
    title: "The Cozy Christmas Host & Feast Planner (8 Pages)",
    price: 12.00,
    oldPrice: 24.00,
    checkoutUrl: "https://app.lava.top/en/products/65418cb1-6e2c-474e-bcb0-4291ff9318f6?currency=USD",
    description: "Host an effortless, warm Christmas dinner without forgetting side dishes or fighting oven space. Engineered for visual clarity with US Letter & A4 printable PDFs.",
    features: [
      "Full Christmas Feast Menu & Beverage Planner",
      "Aisle-by-Aisle Master Grocery & Pantry Checklist",
      "Hour-by-Hour Reverse Oven Temp & Kitchen Map",
      "Guest List, RSVPs, Seating & Allergy Matrix",
      "3-Day Pre-Guest Home & Entryway Reset",
      "Host Budget Breakdown & Make-Ahead Prep Plan",
      "Keepsake Family Holiday Recipe & Timing Card"
    ],
    previews: [
      { src: "/assets/previews/christmas-host/cover.png", title: "Page 1 — Host Planner Cover" },
      { src: "/assets/previews/christmas-host/page_2.png", title: "Page 2 — Feast Menu Planner" },
      { src: "/assets/previews/christmas-host/page_3.png", title: "Page 3 — Aisle Grocery Checklist" },
      { src: "/assets/previews/christmas-host/page_4.png", title: "Page 4 — Oven Sharing & Timeline" },
      { src: "/assets/previews/christmas-host/page_5.png", title: "Page 5 — Guest & Allergy Matrix" },
      { src: "/assets/previews/christmas-host/page_6.png", title: "Page 6 — 3-Day Home Reset" },
      { src: "/assets/previews/christmas-host/page_7.png", title: "Page 7 — Budget & Make-Ahead Plan" },
      { src: "/assets/previews/christmas-host/page_8.png", title: "Page 8 — Keepsake Recipe Card" }
    ]
  },
  christmasmega: {
    niche: "3-in-1 Ultimate Collection",
    title: "Ultimate Christmas Mega Bundle (Games + Host + Holiday Calm)",
    price: 22.00,
    oldPrice: 33.00,
    checkoutUrl: "https://app.lava.top/en/products/23aae698-82af-49cd-8e6c-8f3ea5f1d143?currency=USD",
    description: "Our complete 26-page seasonal bundle saving 33%: get Cozy Christmas Party Games Pack (10p), Cozy Christmas Host & Feast Planner (8p), and Holiday Calm ADHD Survival Kit (8p) in US Letter & A4.",
    features: [
      "Kit 1: Cozy Christmas Party Games & Trivia Pack (10 pages, $9 value)",
      "Kit 2: Cozy Christmas Host & Feast Planner (8 pages, $12 value)",
      "Kit 3: Holiday Calm ADHD & 2027 Reset Kit (8 pages, $12 value)",
      "26 Print-Ready Pages Total in US Letter & A4",
      "Instant Unlimited Lifetime Family & Personal Print Rights"
    ],
    previews: [
      { src: "/assets/previews/christmas-games/cover.png", title: "Kit 1 — Christmas Party Games" },
      { src: "/assets/previews/christmas-host/cover.png", title: "Kit 2 — Cozy Host Planner" },
      { src: "/assets/previews/holiday-calm/cover.png", title: "Kit 3 — Holiday Calm Kit" },
      { src: "/assets/previews/christmas-games/page_2.png", title: "Sample — Emoji Movie Quiz" },
      { src: "/assets/previews/christmas-host/page_4.png", title: "Sample — Oven Temperature Map" },
      { src: "/assets/previews/holiday-calm/page_7.png", title: "Sample — 2027 Anti-Resolution Compass" }
    ]
  },
  kidssanta: {
    niche: "Kids Holiday Printables & Santa",
    title: "Kids Bold & Easy Christmas Coloring, Santa Letter & Busy Pack (12 Pages)",
    price: 9.00,
    oldPrice: 16.00,
    checkoutUrl: "https://app.lava.top/products/56002a9c-2b53-40e6-b366-80f1aa5e330c?currency=USD",
    cover: "/assets/previews/kids-santa/lava_cover_16x9.png",
    description: "12 screen-free holiday pages ready in 60 seconds: Official Personalized Letter From Santa Claus, Frame-Ready Nice List Certificate, Letter to Santa Wishlist, 6 Bold & Easy Cozy Coloring Pages, Word Search & 24-Day Advent Countdown.",
    features: [
      "Official North Pole Letter From Santa Claus + Gold Seal",
      "Frame-Ready Nice List Certificate + Fill-In Wishlist to Santa",
      "6 Bold & Easy Cozy Coloring Pages (Teddy Fireplace, Santa Kitten, Gingerbread, Cocoa, Snow Globe, Reindeer)",
      "Word Search + Christmas Eve Checklist + 24-Day Color-In Advent",
      "Both US Letter & A4 PDFs — Unlimited Family Prints"
    ],
    previews: [
      { src: "/assets/previews/kids-santa/page_1.png", title: "Page 1 — Pack Cover" },
      { src: "/assets/previews/kids-santa/page_2.png", title: "Page 2 — Official Letter From Santa" },
      { src: "/assets/previews/kids-santa/page_3.png", title: "Page 3 — Nice List Certificate" },
      { src: "/assets/previews/kids-santa/page_4.png", title: "Page 4 — Bold & Easy Teddy Coloring Sheet" }
    ]
  },
  giftsprints: {
    niche: "Last-Minute Printable Gifts & Decor",
    title: "Minimalist Christmas Wall Art, Cash Holders, Vouchers & Gift Tags Kit (10 Pages)",
    price: 9.00,
    oldPrice: 16.00,
    checkoutUrl: "https://app.lava.top/products/81374e19-432b-4ff3-9f1a-fba7b5cad2cd?currency=USD",
    cover: "/assets/previews/gifts-prints/lava_cover_16x9.png",
    description: "Skip shipping cutoffs and empty shelves. Print boutique frame-ready winter wall art, creative cash/gift-card envelopes, 4 experience gift vouchers, wine bottle neck tags & minimalist gift tags straight at home.",
    features: [
      "4 Frame-Ready Minimalist Winter Prints (Cream, Deep Pine & Blush)",
      "4 Printable Experience Gift Vouchers (Dinner Date, Spa Unplug, Coffee Run, Wildcard)",
      "2 Fold-Over Creative Holiday Cash Holders & Gift Card Envelopes",
      "4 Hostess Wine & Champagne Neck Tags + 8 Aesthetic To/From Gift Tags",
      "Both US Letter & A4 Print-Ready PDFs"
    ],
    previews: [
      { src: "/assets/previews/gifts-prints/page_1.png", title: "Page 1 — Kit Cover" },
      { src: "/assets/previews/gifts-prints/page_2.png", title: "Page 2 — Minimalist Wall Art" },
      { src: "/assets/previews/gifts-prints/page_3.png", title: "Page 3 — Deep Pine Print" },
      { src: "/assets/previews/gifts-prints/page_4.png", title: "Page 4 — Winter Nordic Print" }
    ]
  },
  reset2027: {
    niche: "2027 NYE & No-Spend Financial Reset",
    title: "2027 NYE Countdown & No-Spend January Reset Kit (10 Pages)",
    price: 12.00,
    oldPrice: 22.00,
    checkoutUrl: "https://app.lava.top/products/ee0efcbf-b9db-40ce-8f1e-77788c8f1d86?currency=USD",
    cover: "/assets/previews/reset-2027/lava_cover_16x9.png",
    description: "Celebrate New Year's Eve and step into January without financial hangover or burnout: 31-day No-Spend tracker, Subscription Leak Audit, Debt Snowball sheet, NYE trivia/capsule & shame-free 30-day habit grid.",
    features: [
      "31-Day No-Spend January Visual Coloring Tracker & Rules",
      "Subscription Leak Audit + Post-Holiday Debt Snowball Planner",
      "2027 Anti-Resolution Compass + NYE Trivia & Midnight Time Capsule",
      "30-Day Low-Friction Habit Grid & January Clean Slate Brain Dump",
      "Both US Letter & A4 PDFs (Printable + GoodNotes ready)"
    ],
    previews: [
      { src: "/assets/previews/reset-2027/page_1.png", title: "Page 1 — Reset Kit Cover" },
      { src: "/assets/previews/reset-2027/page_2.png", title: "Page 2 — No-Spend 31-Day Tracker" },
      { src: "/assets/previews/reset-2027/page_3.png", title: "Page 3 — 2027 Anti-Resolution Compass" },
      { src: "/assets/previews/reset-2027/page_4.png", title: "Page 4 — Debt & Subscription Audit" }
    ]
  },
  paperdoll: {
    niche: "Kids Holiday Quiet Book & Craft",
    title: "Cozy Christmas Paper Dolls & Quiet Book (8 Pages PDF)",
    price: 9.00,
    oldPrice: 16.00,
    checkoutUrl: "https://app.lava.top/products/2e68ab41-d457-4764-9f9e-e6a31b03af35?currency=USD",
    cover: "/assets/previews/paper-doll/lava_cover_16x9.png",
    description: "Screen-free storybook watercolor Christmas Paper Dolls & Dress-Up Quiet Book: 2 Base Dolls (Girl + Elf Helper), 6 holiday outfits with fold-over tabs, 14 pets & winter accessories, Color-Your-Own wardrobe, stands & 2 full play backdrops.",
    features: [
      "2 Standing Base Dolls (Girl in Thermal Pajamas + Elf Helper Boy)",
      "6 Cozy Holiday Outfits with Fold-Over Tabs + Bonus Color-Your-Own Sheet",
      "14 Pets & Winter Accessories (Puppy, Baby Reindeer, Hot Cocoa, Boots, Hats)",
      "2 Full-Page Cozy Play Backdrops (Fireplace Living Room + North Pole Workshop)",
      "Includes Stand Templates + Travel Storage Pouch Cover (US Letter & A4 PDFs)"
    ],
    previews: [
      { src: "/assets/previews/paper-doll/page_1.png", title: "Base Dolls (Girl + Elf)" },
      { src: "/assets/previews/paper-doll/page_2.png", title: "6 Holiday Outfits" },
      { src: "/assets/previews/paper-doll/page_3.png", title: "14 Accessories & Pets" },
      { src: "/assets/previews/paper-doll/page_4.png", title: "Living Room Play Scene" }
    ]
  }
};

function ensureModalsExist() {
  if (!document.getElementById('product-modal')) {
    const pModal = document.createElement('div');
    pModal.className = 'modal-overlay';
    pModal.id = 'product-modal';
    pModal.innerHTML = `
      <div class="modal-box">
        <button class="modal-close" onclick="closeModals()">&times;</button>
        <div id="modal-product-body"></div>
      </div>
    `;
    document.body.appendChild(pModal);
  }

  if (!document.getElementById('image-modal')) {
    const iModal = document.createElement('div');
    iModal.className = 'modal-overlay';
    iModal.id = 'image-modal';
    iModal.innerHTML = `
      <div class="modal-box zoom-box">
        <button class="modal-close" onclick="closeModals()">&times;</button>
        <div class="zoom-wrap">
          <img id="zoom-img" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E" alt="Enlarged preview">
          <div id="zoom-caption" class="zoom-caption"></div>
        </div>
      </div>
    `;
    document.body.appendChild(iModal);
  }
}

function openProductModal(id) {
  ensureModalsExist();
  const p = PRODUCTS[id];
  if (!p) return;

  const body = document.getElementById('modal-product-body');
  let previewsHtml = '';
  if (p.previews && p.previews.length > 0) {
    previewsHtml = `
      <h4 style="margin:24px 0 12px;font-size:0.95rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.04em;">Page Previews (Click to Zoom):</h4>
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(110px, 1fr));gap:12px;margin-bottom:24px;">
        ${p.previews.map(pv => `
          <div style="cursor:pointer;background:#f5f2eb;padding:8px;border-radius:6px;text-align:center;border:1px solid var(--border-light);" onclick="openImageModal('${pv.src}', '${pv.title}')">
            <img src="${pv.src}" alt="${pv.title}" style="border-radius:4px;box-shadow:0 2px 4px rgba(0,0,0,0.06);max-height:140px;object-fit:cover;width:100%;">
            <span style="font-size:0.75rem;display:block;margin-top:6px;color:var(--text-muted);">${pv.title}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  body.innerHTML = `
    <span style="font-size:0.78rem;font-weight:700;text-transform:uppercase;color:var(--primary);letter-spacing:0.05em;">${p.niche}</span>
    <h2 style="font-family:var(--font-serif);font-size:1.85rem;margin:8px 0 14px;color:var(--text-dark);">${p.title}</h2>
    <p style="color:var(--text-muted);line-height:1.6;margin-bottom:20px;">${p.description}</p>
    
    <div style="background:var(--bg-subtle);padding:18px 20px;border-radius:var(--radius-md);margin-bottom:20px;">
      <h4 style="font-size:0.95rem;margin-bottom:10px;color:var(--text-dark);">What's Included:</h4>
      <ul style="padding-left:20px;font-size:0.88rem;color:var(--text-muted);display:flex;flex-direction:column;gap:6px;">
        ${p.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
    </div>

    ${previewsHtml}

    <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--border-light);padding-top:20px;flex-wrap:wrap;gap:12px;">
      <div class="price-box">
        <span class="current-price">$${p.price.toFixed(2)}</span>
        <span class="old-price">$${p.oldPrice.toFixed(2)}</span>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a href="${p.checkoutUrl}" target="_blank" rel="noopener noreferrer" class="direct-buy-btn" style="padding:12px 24px;font-size:1rem;">
          💳 Buy Now &bull; $${p.price.toFixed(2)}
        </a>
      </div>
    </div>
  `;

  document.getElementById('product-modal').classList.add('open');
}

function openImageModal(src, caption) {
  ensureModalsExist();
  const img = document.getElementById('zoom-img');
  img.src = src;
  document.getElementById('zoom-caption').innerText = caption;
  document.getElementById('image-modal').classList.add('open');
}

function closeModals() {
  document.querySelectorAll('.modal-overlay').forEach(el => el.classList.remove('open'));
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModals();
});

document.addEventListener('click', (e) => {
  if (e.target && e.target.classList && e.target.classList.contains('modal-overlay')) {
    closeModals();
  }
});

// Auto-init modal DOM wrappers
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', ensureModalsExist);
} else {
  ensureModalsExist();
}
