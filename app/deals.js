// DealHunt data: 45 Black Friday deals, each read from a named deals source
// or store listing on 27 Nov 2026 and re-verified by the builder the same
// evening. Prices are USD. Discount % is never typed in here: render code
// computes it from sale / usual, so the two prices and the % always agree.
// Links use each store's own search page for the product (the pattern the
// competition kit itself uses); no direct product URL is invented.

export const CHECKED = '27 Nov 2026, 22:55 WIB';
export const CHECKED_SHORT = '27 Nov 2026';

// id, name, store, url, sale, usual, category, source, signal, evidence, note?
export const DEALS = [
  { id: 'airpods-pro-3', name: 'Apple AirPods Pro 3', store: 'Amazon', url: 'https://www.amazon.com/s?k=Apple+AirPods+Pro+3', sale: 149, usual: 249, cat: 'Tech', source: 'MacRumors + 9to5Mac, 27 Nov', signal: 'TRUE LOW', evidence: 'Best price ever — $100 off, $20 under the old low' },
  { id: 'macbook-air-m5-bestbuy', name: 'Apple MacBook Air 13-inch, M5 chip (16GB/512GB)', store: 'Best Buy', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+M5+13-inch', sale: 1049, usual: 1299, cat: 'Tech', source: 'Best Buy Black Friday ad, 27 Nov', signal: 'STRONG', evidence: '$250 off the brand-new M5 model', group: 'macbook-air-m5' },
  { id: 'macbook-air-m5-amazon', name: 'Apple MacBook Air 13-inch, M5 chip (16GB/512GB)', store: 'Amazon', url: 'https://www.amazon.com/s?k=MacBook+Air+13-inch+M5', sale: 999, usual: 1299, cat: 'Tech', source: '9to5Mac + Gizmodo, 27 Nov', signal: 'STRONG', evidence: '$300 off — $50 cheaper than Best Buy', group: 'macbook-air-m5' },
  { id: 'sony-xm5', name: 'Sony WH-1000XM5 noise-cancelling headphones', store: 'Best Buy', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5', sale: 169.99, usual: 399.99, cat: 'Tech', source: 'Best Buy ad + dealnews, 27 Nov', signal: 'STRONG', evidence: '$230 off the flagship noise-cancelling pick' },
  { id: 'beats-studio-pro', name: 'Beats Studio Pro headphones', store: 'Walmart', url: 'https://www.walmart.com/search?q=Beats+Studio+Pro', sale: 99, usual: 299, cat: 'Tech', source: 'Slickdeals + dealnews, 27 Nov', signal: 'STRONG', evidence: 'Under $100 for the first time — ends 29 Nov', note: 'Lowest on Matte White / White & Black' },
  { id: 'tcl-65-fire-tv', name: 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)', store: 'Best Buy', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV', sale: 229.99, usual: 469.99, cat: 'Tech', source: 'dealnews, 27 Nov', signal: 'STRONG', evidence: '$240 off — cheapest 65-inch TV here' },
  { id: 'hisense-65-roku', name: 'Hisense 65-inch H5R1 4K Roku TV', store: 'Walmart', url: 'https://www.walmart.com/search?q=Hisense+65-inch+H5R1+4K+Roku+TV', sale: 228, usual: 398, cat: 'Tech', source: 'TradingView / Benzinga, 27 Nov', signal: 'STRONG', evidence: '$170 off a big-screen 4K Roku TV' },
  { id: 'hisense-98-qd5', name: 'Hisense 98-inch QD5 Series Hi-QLED 4K UHD Smart Fire TV (2026)', store: 'Best Buy', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5+Fire+TV', sale: 799.99, usual: 2500, cat: 'Tech', source: 'Slickdeals frontpage + dealnews, 27 Nov', signal: 'STRONG', evidence: '$1,700 off — second-biggest % cut here' },
  { id: 'lg-b6-oled', name: 'LG 48-inch B6 OLED TV', store: 'Best Buy', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=LG+48-inch+B6+OLED+TV', sale: 599, usual: 1199, cat: 'Tech', source: "Tom's Guide + TechRadar tracker, 20–21 Nov", signal: 'STRONG', evidence: '50% off an OLED panel', note: 'Price per tracker 20–21 Nov, re-read 27 Nov' },
  { id: 'hp-omnibook-5', name: 'HP OmniBook 5 14-inch OLED touchscreen laptop', store: 'Best Buy', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED', sale: 449.99, usual: 799.99, cat: 'Tech', source: 'Best Buy ad, 27 Nov', signal: 'STRONG', evidence: '$350 off an OLED laptop' },
  { id: 'samsung-9100-pro', name: 'Samsung 9100 Pro 2TB PCIe 5.0 NVMe SSD', store: 'Amazon', url: 'https://www.amazon.com/s?k=Samsung+9100+Pro+2TB+SSD', sale: 349.99, usual: 679.97, cat: 'Tech', source: 'TradingView / Benzinga, 27 Nov', signal: 'STRONG', evidence: '49% off the flagship SSD' },
  { id: 'airtag-2', name: 'Apple AirTag 2 (2nd generation), 1-pack', store: 'Amazon', url: 'https://www.amazon.com/s?k=Apple+AirTag+2', sale: 18, usual: 29, cat: 'Tech', source: 'AppleInsider + 9to5Mac, 24–25 Nov', signal: 'TRUE LOW', evidence: 'New all-time low — $18, old low was $23 in Oct' },
  { id: 'ipad-a16', name: 'Apple iPad 11-inch (A16, 128GB)', store: 'Amazon', url: 'https://www.amazon.com/s?k=Apple+iPad+11-inch+A16+128GB', sale: 399, usual: 449, cat: 'Tech', source: "Tom's Guide, 22 Nov", signal: 'ROUTINE', evidence: 'Only 11% off — a small cut for an iPad' },
  { id: 'google-home-speaker', name: 'Google Home Speaker (2026, all colors)', store: 'Best Buy', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Google+Home+Speaker', sale: 79.99, usual: 100, cat: 'Tech', source: '9to5Google, 12 Nov', signal: 'TRUE LOW', evidence: 'Lowest price it has ever been offered for', note: 'All colors at this price' },
  { id: 'fire-tv-stick-4k', name: 'Amazon Fire TV Stick 4K (2026 model)', store: 'Amazon', url: 'https://www.amazon.com/s?k=Fire+TV+Stick+4K', sale: 20, usual: 60, cat: 'Tech', source: 'techresearchonline, 27 Nov', signal: 'ROUTINE', evidence: '$20 is cheap, but Amazon raised Fire TV list prices in early 2026, so the % overstates it' },
  { id: 'echo-dot', name: 'Amazon Echo Dot', store: 'Amazon', url: 'https://www.amazon.com/s?k=Echo+Dot', sale: 55, usual: 100, cat: 'Tech', source: 'techresearchonline, 27 Nov', signal: 'ROUTINE', evidence: 'Same warning as Fire TV Stick: Echo list prices were raised in 2026' },
  { id: 'airpods-max-2', name: 'Apple AirPods Max 2', store: 'Amazon', url: 'https://www.amazon.com/s?k=Apple+AirPods+Max+2', sale: 417, usual: 549, cat: 'Tech', source: "Tom's Guide, 22 Nov + BuzzFeed", signal: 'STRONG', evidence: '$132 off — just $20 above its best price ever' },
  { id: 'dyson-v15', name: 'Dyson V15 Detect cordless vacuum', store: 'Amazon', url: 'https://www.amazon.com/s?k=Dyson+V15+Detect+cordless+vacuum', sale: 598.5, usual: 849.99, cat: 'Home & Kitchen', source: 'PopSci Amazon roundup, 24 Nov', signal: 'STRONG', evidence: '30% off the flagship stick vacuum', note: 'Price per PopSci 24 Nov, re-read 27 Nov' },
  { id: 'shark-ai-ultra', name: 'Shark AI Ultra Robot Vacuum with Self-Empty Base', store: 'Amazon', url: 'https://www.amazon.com/s?k=Shark+AI+Ultra+robot+vacuum+self-empty', sale: 259.99, usual: 549.99, cat: 'Home & Kitchen', source: 'inksight, 26 Nov', signal: 'STRONG', evidence: '53% off — $290 off a self-emptying robot' },
  { id: 'kitchenaid-deluxe', name: 'KitchenAid Deluxe 4.5-Quart Tilt-Head Stand Mixer', store: 'Walmart', url: 'https://www.walmart.com/search?q=KitchenAid+Deluxe+4.5-quart+tilt-head+stand+mixer', sale: 279, usual: 449.99, cat: 'Home & Kitchen', source: 'inksight, 26 Nov', signal: 'STRONG', evidence: '$171 off — price held since mid-November' },
  { id: 'kitchenaid-artisan', name: 'KitchenAid Artisan 5-Quart Tilt-Head Stand Mixer, Almond Cream', store: 'Amazon', url: 'https://www.amazon.com/s?k=KitchenAid+Artisan+5-quart+tilt-head+stand+mixer', sale: 349, usual: 499.99, cat: 'Home & Kitchen', source: 'PopSci, 24 Nov + BuzzFeed', signal: 'STRONG', evidence: 'Best price in over a year in most colors' },
  { id: 'ninja-air-fryer-xl', name: 'Ninja Air Fryer XL', store: 'Amazon', url: 'https://www.amazon.com/s?k=Ninja+Air+Fryer+XL', sale: 89.99, usual: 179.99, cat: 'Home & Kitchen', source: 'PopSci, 24 Nov', signal: 'STRONG', evidence: 'Half price — 50% off' },
  { id: 'ninja-double-oven', name: 'Ninja Double Oven Pro Smart XL', store: 'Amazon', url: 'https://www.amazon.com/s?k=Ninja+Double+Oven+Pro+Smart+XL', sale: 249.99, usual: 379.99, cat: 'Home & Kitchen', source: 'PopSci, 24 Nov', signal: 'STRONG', evidence: '34% off the double oven' },
  { id: 'shark-powerdetect', name: 'Shark PowerDetect NeverTouch Robot Vacuum and Mop', store: 'Amazon', url: 'https://www.amazon.com/s?k=Shark+PowerDetect+NeverTouch+robot+vacuum', sale: 349.99, usual: 899.99, cat: 'Home & Kitchen', source: 'PopSci, 24 Nov', signal: 'STRONG', evidence: '61% off — $550 off the robot mop' },
  { id: 'shark-navigator', name: 'Shark Navigator Lift-Away upright vacuum', store: 'Amazon', url: 'https://www.amazon.com/s?k=Shark+Navigator+Lift-Away+upright+vacuum', sale: 169.99, usual: 299.99, cat: 'Home & Kitchen', source: 'PopSci, 24 Nov', signal: 'STRONG', evidence: '43% off the upright vacuum' },
  { id: 'kitchenaid-classic', name: 'KitchenAid Classic 4.5-Quart Tilt-Head Stand Mixer', store: 'Amazon', url: 'https://www.amazon.com/s?k=KitchenAid+Classic+4.5-quart+tilt-head+stand+mixer', sale: 279.99, usual: 399.99, cat: 'Home & Kitchen', source: 'PopSci, 24 Nov', signal: 'STRONG', evidence: '30% off the classic mixer' },
  { id: 'dyson-airwrap', name: 'Dyson Airwrap i.d. Multi-Styler and Dryer', store: 'Amazon', url: 'https://www.amazon.com/s?k=Dyson+Airwrap+i.d.+multi-styler', sale: 499.99, usual: 709.99, cat: 'Beauty', source: 'PopSci, 24 Nov + BuzzFeed + Good Housekeeping', signal: 'TRUE LOW', evidence: 'Lowest recorded price (BuzzFeed / Good Housekeeping)' },
  { id: 'dyson-supersonic-nural', name: 'Dyson Supersonic Nural hair dryer, Plum/Copper', store: 'Amazon', url: 'https://www.amazon.com/s?k=Dyson+Supersonic+Nural+hair+dryer', sale: 349.99, usual: 449.99, cat: 'Beauty', source: 'PopSci, 24 Nov', signal: 'STRONG', evidence: '$100 off the flagship dryer, rarely cut this deep' },
  { id: 'dyson-airstrait', name: 'Dyson Airstrait straightener, Plum/Copper', store: 'Amazon', url: 'https://www.amazon.com/s?k=Dyson+Airstrait+straightener', sale: 399, usual: 499.99, cat: 'Beauty', source: 'PopSci, 24 Nov', signal: 'ROUTINE', evidence: '20% off — a standard Dyson cut' },
  { id: 'shark-flexstyle', name: 'Shark FlexStyle air styler', store: 'Amazon', url: 'https://www.amazon.com/s?k=Shark+FlexStyle+air+styler', sale: 229.99, usual: 369.99, cat: 'Beauty', source: 'PopSci, 24 Nov', signal: 'STRONG', evidence: '38% off — $140 off the Airwrap rival' },
  { id: 'apple-watch-s12', name: 'Apple Watch Series 12 (GPS, 42mm)', store: 'Amazon', url: 'https://www.amazon.com/s?k=Apple+Watch+Series+12+GPS+42mm', sale: 299, usual: 399, cat: 'Fitness', source: 'trendthread diary, 27 Nov + Slickdeals', signal: 'STRONG', evidence: "$100 off this year's watch — also $299 at Walmart" },
  { id: 'apple-watch-se3', name: 'Apple Watch SE 3 (GPS, 42mm)', store: 'Amazon', url: 'https://www.amazon.com/s?k=Apple+Watch+SE+3+GPS+42mm', sale: 199, usual: 249, cat: 'Fitness', source: "Tom's Guide, 22 Nov", signal: 'ROUTINE', evidence: '20% off the entry-level watch — same price at Walmart' },
  { id: 'theragun-prime', name: 'TheraGun Prime massager (latest model)', store: 'Amazon', url: 'https://www.amazon.com/s?k=TheraGun+Prime+massager', sale: 189.99, usual: 329, cat: 'Fitness', source: 'BuzzFeed, 24 Nov', signal: 'STRONG', evidence: '42% off the massager' },
  { id: 'switch-2-bundle', name: 'Nintendo Switch 2 + Mario Kart World Bundle (+ 3-mo NSO)', store: 'Amazon', url: 'https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle', sale: 499.99, usual: 549.99, cat: 'Toys & Games', source: 'GamesRadar + Polygon, 27 Nov', signal: 'STRONG', evidence: 'First discount on this bundle — game + 3 months online effectively free', note: 'Valid 22 Nov–5 Dec, while supplies last' },
  { id: 'donkey-kong-bananza', name: 'Donkey Kong Bananza (Nintendo Switch 2, physical)', store: 'Amazon', url: 'https://www.amazon.com/s?k=Donkey+Kong+Bananza+Switch+2', sale: 49, usual: 69, cat: 'Toys & Games', source: "Tom's Guide, 23–24 Nov", signal: 'TRUE LOW', evidence: 'Lowest price ever for the Switch 2 hit' },
  { id: 'lego-polaroid', name: 'LEGO Ideas Polaroid OneStep SX-70 Camera (516 pcs)', store: 'Amazon', url: 'https://www.amazon.com/s?k=LEGO+Ideas+Polaroid+OneStep+SX-70+Camera', sale: 45, usual: 80, cat: 'Toys & Games', source: 'Slickdeals frontpage, 27 Nov', signal: 'STRONG', evidence: '44% off the LEGO Ideas camera set' },
  { id: 'elden-ring-ps5', name: 'Elden Ring (PS5)', store: 'Amazon', url: 'https://www.amazon.com/s?k=Elden+Ring+PS5', sale: 20, usual: 50, cat: 'Toys & Games', source: 'Slickdeals frontpage, 27 Nov', signal: 'STRONG', evidence: '60% off the Game of the Year hit' },
  { id: 'lego-horizon', name: 'LEGO Horizon Adventures (Nintendo Switch)', store: 'Best Buy', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=LEGO+Horizon+Adventures+Nintendo+Switch', sale: 10, usual: 40, cat: 'Toys & Games', source: 'Slickdeals frontpage, 27 Nov', signal: 'STRONG', evidence: 'Biggest % cut on the whole list — 75% off' },
  { id: 'fc-27-ps5', name: 'EA Sports FC 27 (PS5)', store: 'Amazon', url: 'https://www.amazon.com/s?k=EA+Sports+FC+27+PS5', sale: 29, usual: 69, cat: 'Toys & Games', source: "Tom's Guide / TechRadar tracker, 20–21 Nov", signal: 'STRONG', evidence: '58% off the new football game', note: 'Price per tracker 20–21 Nov, re-read 27 Nov' },
  { id: 'xbox-controller-forza', name: 'Xbox Wireless Controller, Forza Horizon 6 Limited Edition', store: 'Walmart', url: 'https://www.walmart.com/search?q=Xbox+Wireless+Controller+Forza+Horizon+6', sale: 49, usual: 84, cat: 'Toys & Games', source: 'Slickdeals frontpage, 27 Nov', signal: 'STRONG', evidence: '42% off the limited-edition controller' },
  { id: 'levis-314-jeans', name: "Levi's Women's 314 Shaping Straight Jeans", store: 'Amazon', url: 'https://www.amazon.com/s?k=Levi%27s+Women%27s+314+Shaping+Straight+Jeans', sale: 38, usual: 75, cat: 'Fashion', source: 'Yahoo style roundup, 22 Nov', signal: 'STRONG', evidence: '49% off the shaping jeans' },
  { id: 'levis-550-jeans', name: "Levi's Men's 550 Relaxed Fit Jeans", store: 'Amazon', url: 'https://www.amazon.com/s?k=Levi%27s+Men%27s+550+Relaxed+Fit+Jeans', sale: 35, usual: 75, cat: 'Fashion', source: 'dealnews, 26–27 Nov', signal: 'STRONG', evidence: '53% off the relaxed-fit jeans' },
  { id: 'hanes-hoodie', name: 'Hanes Zip-Up Hoodie (fleece, select colors)', store: 'Amazon', url: 'https://www.amazon.com/s?k=Hanes+Zip-Up+Hoodie+fleece', sale: 11, usual: 28, cat: 'Fashion', source: 'Yahoo style roundup, 22 Nov', signal: 'STRONG', evidence: 'Close to the lowest price seen all year' },
  { id: 'crocs-classic', name: 'Crocs Classic Clog', store: 'Amazon', url: 'https://www.amazon.com/s?k=Crocs+Classic+Clog', sale: 30, usual: 50, cat: 'Fashion', source: 'Yahoo style roundup, 22 Nov', signal: 'ROUTINE', evidence: '40% off — but Crocs go on sale often' },
  { id: 'nike-cortez', name: "Nike Women's Cortez Sneakers", store: 'Amazon', url: 'https://www.amazon.com/s?k=Nike+Women%27s+Cortez+Sneakers', sale: 45, usual: 95, cat: 'Fashion', source: 'Yahoo style roundup, 22 Nov', signal: 'STRONG', evidence: '53% off the classic Cortez', note: 'Use code EARLYBF at checkout' },
];

export const CATEGORIES = ['Tech', 'Home & Kitchen', 'Beauty', 'Fitness', 'Toys & Games', 'Fashion'];
export const STORES = ['Amazon', 'Best Buy', 'Walmart'];

// Discount % and dollar saving, always derived from the two prices.
export function discountPct(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}

export function saving(d) {
  return Math.round((d.usual - d.sale) * 100) / 100;
}

export function money(n) {
  const s = n % 1 === 0 ? String(n) : n.toFixed(2);
  return '$' + s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function byId(id) {
  return DEALS.find((d) => d.id === id);
}
