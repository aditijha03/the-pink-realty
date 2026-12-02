# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: trust-strip.spec.js >> TrustStrip & RERA gating >> renders valid cells, respects reraVerified, passes 320/768/1280 layout & axe AA in light/dark
- Location: tests\trust-strip.spec.js:25:3

# Error details

```
Error: Overflow at 768px in dark

expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

# Page snapshot

```yaml
- generic [ref=f1e2]:
  - banner [ref=f1e3]:
    - generic [ref=f1e4]:
      - link [ref=f1e5] [cursor=pointer]:
        - /url: /
        - img "The Pink Realty Logo" [ref=f1e6]
      - generic [ref=f1e7]:
        - button "Admin Login" [ref=f1e8] [cursor=pointer]
        - button "Toggle Menu" [ref=f1e13] [cursor=pointer]
  - main [ref=f1e15]:
    - status [ref=f1e16]:
      - generic [ref=f1e17]: Loading The Pink Realty
    - generic [ref=f1e19]:
      - generic [ref=f1e24]:
        - generic [ref=f1e25]: Buy / Sell / Rent / Property Guidance
        - heading [level=1] [ref=f1e28]:
          - generic [ref=f1e29]: Find a placethat feels
          - generic [ref=f1e30]: RIGHT.
        - paragraph [ref=f1e32]: Your trusted partner in buying, selling and finding the perfect property in Mumbai & Navi Mumbai.
        - generic [ref=f1e33]:
          - generic [ref=f1e35]:
            - generic [ref=f1e36]:
              - button "Buy" [ref=f1e37] [cursor=pointer]
              - button "Rent" [ref=f1e39] [cursor=pointer]
              - button "Sell" [ref=f1e40] [cursor=pointer]
              - button "Projects" [ref=f1e41] [cursor=pointer]
            - generic [ref=f1e42]:
              - generic [ref=f1e43]:
                - generic [ref=f1e44]: Location
                - textbox "Any Location" [ref=f1e49]
              - generic [ref=f1e50]:
                - generic [ref=f1e51]: Property Type
                - generic [ref=f1e52]: Any Type
              - button "Search" [ref=f1e58] [cursor=pointer]
          - generic [ref=f1e63]: Featured property
      - region "Key trust indicators" [ref=f1e66]:
        - generic [ref=f1e69]:
          - generic [ref=f1e76]:
            - generic [ref=f1e77]: 25+
            - generic [ref=f1e78]: Years of experience
          - generic [ref=f1e85]:
            - generic [ref=f1e86]: MahaRERA
            - generic [ref=f1e87]:
              - text: Registered agent ·
              - link "A031332401353" [ref=f1e88] [cursor=pointer]:
                - /url: https://maharerait.mahaonline.gov.in
          - generic [ref=f1e100]:
            - generic [ref=f1e101]: "8"
            - generic [ref=f1e102]: properties listed now
          - generic [ref=f1e110]:
            - generic [ref=f1e111]: 0%
            - generic [ref=f1e112]: Brokerage
      - generic [ref=f1e113]:
        - generic [ref=f1e114]:
          - generic [ref=f1e115]:
            - heading "Featured Properties" [level=2] [ref=f1e117]
            - paragraph [ref=f1e118]: Handpicked properties for your next big move.
          - link "View All Properties" [ref=f1e119] [cursor=pointer]:
            - /url: /property-list
        - generic [ref=f1e122]:
          - link "Test Property 1 For Sale Toggle wishlist Test Property 1 Navi Mumbai 2 Beds 1100 sq.ft ₹1.25 Cr EMI from ₹86,782/month · Calculate View Details" [ref=f1e124] [cursor=pointer]:
            - /url: /property/test-property-1
            - generic [ref=f1e125]:
              - img "Test Property 1" [ref=f1e126]
              - generic [ref=f1e127]: For Sale
              - button "Toggle wishlist" [ref=f1e128]
            - generic:
              - heading "Test Property 1" [level=3] [ref=f1e131]
              - generic: Navi Mumbai
              - generic:
                - generic: 2 Beds
                - generic: 1100 sq.ft
              - generic [ref=f1e132]:
                - generic [ref=f1e133]:
                  - generic [ref=f1e134]: ₹1.25 Cr
                  - generic [ref=f1e135]: EMI from ₹86,782/month · Calculate
                - generic [ref=f1e136]: View Details
          - link "Test Property 2 For Sale Toggle wishlist Test Property 2 Navi Mumbai 2 Beds 1100 sq.ft ₹1.25 Cr EMI from ₹86,782/month · Calculate View Details" [ref=f1e138] [cursor=pointer]:
            - /url: /property/test-property-2
            - generic [ref=f1e139]:
              - img "Test Property 2" [ref=f1e140]
              - generic [ref=f1e141]: For Sale
              - button "Toggle wishlist" [ref=f1e142]
            - generic:
              - heading "Test Property 2" [level=3] [ref=f1e145]
              - generic: Navi Mumbai
              - generic:
                - generic: 2 Beds
                - generic: 1100 sq.ft
              - generic [ref=f1e146]:
                - generic [ref=f1e147]:
                  - generic [ref=f1e148]: ₹1.25 Cr
                  - generic [ref=f1e149]: EMI from ₹86,782/month · Calculate
                - generic [ref=f1e150]: View Details
          - link "Test Property 3 For Sale Toggle wishlist Test Property 3 Navi Mumbai 2 Beds 1100 sq.ft ₹1.25 Cr EMI from ₹86,782/month · Calculate View Details" [ref=f1e152] [cursor=pointer]:
            - /url: /property/test-property-3
            - generic [ref=f1e153]:
              - img "Test Property 3" [ref=f1e154]
              - generic [ref=f1e155]: For Sale
              - button "Toggle wishlist" [ref=f1e156]
            - generic:
              - heading "Test Property 3" [level=3] [ref=f1e159]
              - generic: Navi Mumbai
              - generic:
                - generic: 2 Beds
                - generic: 1100 sq.ft
              - generic [ref=f1e160]:
                - generic [ref=f1e161]:
                  - generic [ref=f1e162]: ₹1.25 Cr
                  - generic [ref=f1e163]: EMI from ₹86,782/month · Calculate
                - generic [ref=f1e164]: View Details
      - generic [ref=f1e166]:
        - generic [ref=f1e167]:
          - generic [ref=f1e168]:
            - heading "Explore by Property Type" [level=2] [ref=f1e170]
            - paragraph [ref=f1e171]: Find the perfect property that matches your lifestyle.
          - link "View All" [ref=f1e172] [cursor=pointer]:
            - /url: /property-list
        - generic [ref=f1e175]:
          - link [ref=f1e177] [cursor=pointer]:
            - /url: /property-list?propertyType=apartment
            - img "Apartments properties" [ref=f1e178]
            - generic [ref=f1e180]:
              - heading "Apartments" [level=3] [ref=f1e186]
              - generic [ref=f1e187]: View properties
          - link [ref=f1e191] [cursor=pointer]:
            - /url: /property-list?propertyType=villa
            - img "Villas properties" [ref=f1e192]
            - generic [ref=f1e194]:
              - heading "Villas" [level=3] [ref=f1e199]
              - generic [ref=f1e200]: View properties
          - link [ref=f1e204] [cursor=pointer]:
            - /url: /property-list?keyword=plot
            - img "Plots properties" [ref=f1e205]
            - generic [ref=f1e207]:
              - heading "Plots" [level=3] [ref=f1e211]
              - generic [ref=f1e212]: View properties
          - link [ref=f1e216] [cursor=pointer]:
            - /url: /property-list?propertyType=commercial
            - img "Commercial properties" [ref=f1e217]
            - generic [ref=f1e219]:
              - heading "Commercial" [level=3] [ref=f1e224]
              - generic [ref=f1e225]: View properties
          - link [ref=f1e229] [cursor=pointer]:
            - /url: /property-list?sort=newest
            - img "New Projects properties" [ref=f1e230]
            - generic [ref=f1e232]:
              - heading "New Projects" [level=3] [ref=f1e237]
              - generic [ref=f1e238]: View properties
      - generic [ref=f1e243]:
        - generic [ref=f1e244]:
          - generic [ref=f1e245]: Premium Project
          - img "Test Property 1" [ref=f1e246]
          - generic [ref=f1e247]:
            - button "Previous image" [ref=f1e248] [cursor=pointer]
            - generic [ref=f1e251]: 1 / 3
            - button "Next image" [ref=f1e252] [cursor=pointer]
        - generic [ref=f1e255]:
          - generic [ref=f1e256]: Premium Residential
          - heading "Test Property 1" [level=2] [ref=f1e257]
          - generic [ref=f1e258]: Navi Mumbai
          - generic [ref=f1e262]:
            - generic [ref=f1e263]: 2 BHK
            - generic [ref=f1e264]: ₹ 1.25 Cr Onwards
          - paragraph
          - generic [ref=f1e265]:
            - generic [ref=f1e266]: Clubhouse
            - generic [ref=f1e275]: Swimming Pool
            - generic [ref=f1e282]: Gym & Wellness
            - generic [ref=f1e291]: Children's Play Area
          - button "Enquire Now" [ref=f1e298] [cursor=pointer]
      - generic [ref=f1e301]:
        - generic [ref=f1e302]:
          - generic [ref=f1e303]:
            - heading "Popular Locations" [level=2] [ref=f1e305]
            - paragraph [ref=f1e306]: Explore the best places to live, work and invest.
          - link "View All Locations" [ref=f1e307] [cursor=pointer]:
            - /url: /property-list
        - generic [ref=f1e310]:
          - link [ref=f1e312] [cursor=pointer]:
            - /url: /property-list?location=Mumbai
            - img "Properties in Mumbai" [ref=f1e313]
            - generic [ref=f1e315]:
              - heading "Mumbai" [level=3] [ref=f1e320]
              - paragraph [ref=f1e321]: Explore properties
              - generic [ref=f1e322]: View properties
          - link [ref=f1e326] [cursor=pointer]:
            - /url: /property-list?location=Navi%20Mumbai
            - img "Properties in Navi Mumbai" [ref=f1e327]
            - generic [ref=f1e329]:
              - heading "Navi Mumbai" [level=3] [ref=f1e334]
              - paragraph [ref=f1e335]: Explore properties
              - generic [ref=f1e336]: View properties
          - link [ref=f1e340] [cursor=pointer]:
            - /url: /property-list?location=Thane
            - img "Properties in Thane" [ref=f1e341]
            - generic [ref=f1e343]:
              - heading "Thane" [level=3] [ref=f1e348]
              - paragraph [ref=f1e349]: Explore properties
              - generic [ref=f1e350]: View properties
          - link [ref=f1e354] [cursor=pointer]:
            - /url: /property-list?location=Panvel
            - img "Properties in Panvel" [ref=f1e355]
            - generic [ref=f1e357]:
              - heading "Panvel" [level=3] [ref=f1e362]
              - paragraph [ref=f1e363]: Explore properties
              - generic [ref=f1e364]: View properties
          - link [ref=f1e368] [cursor=pointer]:
            - /url: /property-list?location=Pune
            - img "Properties in Pune" [ref=f1e369]
            - generic [ref=f1e371]:
              - heading "Pune" [level=3] [ref=f1e376]
              - paragraph [ref=f1e377]: Explore properties
              - generic [ref=f1e378]: View properties
      - generic [ref=f1e381]:
        - generic [ref=f1e383]:
          - heading "Why The Pink Realty" [level=2] [ref=f1e385]
          - paragraph [ref=f1e386]: More than just properties — we offer trusted guidance.
        - generic [ref=f1e387]:
          - generic [ref=f1e388]:
            - heading "Trusted Guidance" [level=3] [ref=f1e392]
            - paragraph [ref=f1e393]: Honest advice at every step of your journey.
          - generic [ref=f1e394]:
            - heading "Local Market Expertise" [level=3] [ref=f1e399]
            - paragraph [ref=f1e400]: In-depth insights for better decisions.
          - generic [ref=f1e401]:
            - heading "Curated Opportunities" [level=3] [ref=f1e406]
            - paragraph [ref=f1e407]: Carefully screened residential and commercial properties.
          - generic [ref=f1e408]:
            - heading "0% Brokerage Fee" [level=3] [ref=f1e414]
            - paragraph [ref=f1e415]: Zero brokerage charges with personalized end-to-end service.
      - generic [ref=f1e421]:
        - heading "Know someone looking for a home? Refer & earn." [level=2] [ref=f1e422]
        - paragraph [ref=f1e423]: Introduce property buyers or sellers, or collaborate with us as a partner. Earn attractive rewards upon successful deal closures.
        - link "Refer and earn" [ref=f1e425] [cursor=pointer]:
          - /url: /refer-and-earn
      - generic [ref=f1e440]:
        - heading "Planning a home loan? Know your EMI in seconds." [level=2] [ref=f1e441]
        - paragraph [ref=f1e442]: Check your monthly payment, total interest and loan breakdown.
        - generic [ref=f1e443]:
          - generic [ref=f1e444]:
            - generic [ref=f1e445]: ₹
            - spinbutton "Property Price" [ref=f1e446]
          - button "Calculate my EMI" [ref=f1e447] [cursor=pointer]
      - generic [ref=f1e452]:
        - generic [ref=f1e454]:
          - heading "What Our Clients Say" [level=2] [ref=f1e456]
          - paragraph [ref=f1e457]: Real stories. Happy homeowners.
        - generic [ref=f1e458]:
          - generic [ref=f1e464]:
            - paragraph [ref=f1e465]: "\"From the first meeting to closing, the entire process was seamless and stress-free. Mr. Shiv & Maahi was incredibly responsive, handling every detail with professionalism and warmth. They truly went above and beyond to make sure we were comfortable and informed. If you want a top-notch, worry-free experience, choose The Pink Realty!\""
            - heading "Mr. Pravin Kale & Mrs. Shalaka Kale" [level=4] [ref=f1e467]
          - button "Previous testimonial" [ref=f1e468] [cursor=pointer]
          - button "Next testimonial" [ref=f1e471] [cursor=pointer]
          - generic [ref=f1e474]:
            - button "Go to testimonial 1" [ref=f1e475] [cursor=pointer]
            - button "Go to testimonial 2" [ref=f1e476] [cursor=pointer]
            - button "Go to testimonial 3" [ref=f1e477] [cursor=pointer]
      - generic [ref=f1e479]:
        - generic [ref=f1e481]:
          - heading "Frequently Asked Questions" [level=2] [ref=f1e483]
          - paragraph [ref=f1e484]: Everything you need to know about buying property with us.
        - generic [ref=f1e485]:
          - generic [ref=f1e487]:
            - button [expanded] [ref=f1e488] [cursor=pointer]:
              - heading "What areas do you cover for property services?" [level=3] [ref=f1e489]
            - generic [ref=f1e492]: We primarily operate across Mumbai, Navi Mumbai, Thane, Panvel, and Pune, offering a wide range of residential and commercial properties.
          - generic [ref=f1e495]:
            - button [ref=f1e496] [cursor=pointer]:
              - heading "How do I verify RERA registration for a property?" [level=3] [ref=f1e497]
            - generic: Where RERA registration applies (such as eligible new residential and commercial developments), you can verify the project's registration details directly on the official MahaRERA website before making any commitment.
          - generic [ref=f1e502]:
            - button [ref=f1e503] [cursor=pointer]:
              - heading "Do you help with home loans and documentation?" [level=3] [ref=f1e504]
            - generic: Absolutely. We provide end-to-end assistance, including connecting you with leading banks for home loans and guiding you through all legal documentation.
          - generic [ref=f1e509]:
            - button [ref=f1e510] [cursor=pointer]:
              - heading "How much is the brokerage fee?" [level=3] [ref=f1e511]
            - generic: We charge 0% brokerage fee with complete transparency and zero hidden charges, helping you save more on your property journey.
      - generic [ref=f1e516]:
        - heading "Your Local Real Estate Experts" [level=2] [ref=f1e518]
        - paragraph [ref=f1e519]: The Pink Realty is a premier real estate consultancy dedicated to helping you find the perfect property in Mumbai, Navi Mumbai, Thane, Panvel, and Pune. With 25+ years of local market knowledge, we specialize in curating residential and commercial opportunities. As a MahaRERA registered agent (A031332401353), we guide you with complete transparency.
        - paragraph [ref=f1e520]: Whether you are looking to buy a luxury sea-facing apartment, rent a premium villa, or invest in emerging pre-launch projects, our personalized service ensures a seamless and stress-free experience. We understand that finding a home is more than a transaction; it is about finding a place that feels right. Trust our honest guidance to navigate legal documentation, home loans, and property management with complete transparency.
      - generic [ref=f1e521]:
        - generic:
          - img "Modern apartment balcony overlooking the city skyline"
        - generic:
          - img "Luxurious modern living room interior"
        - generic [ref=f1e523]:
          - generic [ref=f1e524]:
            - generic [ref=f1e525]: Your Dream Home Awaits
            - heading "Ready to find your next property?" [level=2] [ref=f1e529]
            - paragraph [ref=f1e530]: Let our experts help you find the perfect home or investment opportunity tailored to your needs.
          - button "Enquire Now" [ref=f1e531] [cursor=pointer]
  - contentinfo [ref=f1e533]:
    - generic [ref=f1e534]:
      - generic [ref=f1e535]:
        - generic [ref=f1e536]:
          - link [ref=f1e537] [cursor=pointer]:
            - /url: /
            - img "The Pink Realty Logo" [ref=f1e538]
          - paragraph [ref=f1e539]: Your trusted partner in buying, selling and finding the perfect property in Mumbai & Navi Mumbai. Your Property, Our Priority.
          - button "List your property" [ref=f1e540] [cursor=pointer]
        - generic [ref=f1e541]:
          - heading "Quick Links" [level=4] [ref=f1e542]
          - list [ref=f1e543]:
            - listitem [ref=f1e544]:
              - link "Discover" [ref=f1e545] [cursor=pointer]:
                - /url: /
            - listitem [ref=f1e546]:
              - link "Our Story" [ref=f1e547] [cursor=pointer]:
                - /url: /about-us
            - listitem [ref=f1e548]:
              - link "Our Craft" [ref=f1e549] [cursor=pointer]:
                - /url: /services
            - listitem [ref=f1e550]:
              - link "Signature Collection" [ref=f1e551] [cursor=pointer]:
                - /url: /property-list
            - listitem [ref=f1e552]:
              - link "EMI Calculator" [ref=f1e553] [cursor=pointer]:
                - /url: /emi-calculator
            - listitem [ref=f1e554]:
              - link "Refer & Earn" [ref=f1e555] [cursor=pointer]:
                - /url: /refer-and-earn
            - listitem [ref=f1e556]:
              - link "Let's Connect" [ref=f1e557] [cursor=pointer]:
                - /url: /contact-us
        - generic [ref=f1e558]:
          - heading "Contact Us" [level=4] [ref=f1e559]
          - list [ref=f1e560]:
            - listitem [ref=f1e561]:
              - link "+91 87562 50303" [ref=f1e564] [cursor=pointer]:
                - /url: tel:+918756250303
            - listitem [ref=f1e565]:
              - link "info@thepinkrealty.com" [ref=f1e569] [cursor=pointer]:
                - /url: mailto:info@thepinkrealty.com
            - listitem [ref=f1e570]:
              - generic [ref=f1e574]: Office No.007, Shah Heritage Chs Limited, Plot No 09, Seawoods West, Sector 42A, SeawoodsNavi Mumbai, Maharashtra 400706
        - generic [ref=f1e575]:
          - heading "Follow Us" [level=4] [ref=f1e576]
          - generic [ref=f1e577]:
            - link "Facebook" [ref=f1e578] [cursor=pointer]:
              - /url: https://www.facebook.com/Thepinkrealty
            - link "Instagram" [ref=f1e581] [cursor=pointer]:
              - /url: https://www.instagram.com/thepinkrealty/
            - link "LinkedIn" [ref=f1e585] [cursor=pointer]:
              - /url: https://www.linkedin.com/in/shiv-prajapati-9b6684293/
          - paragraph [ref=f1e590]: Get the latest updates
          - generic [ref=f1e591]:
            - textbox "Your email address" [ref=f1e592]
            - button "Subscribe" [ref=f1e593] [cursor=pointer]
      - generic [ref=f1e598]:
        - generic [ref=f1e599]:
          - paragraph [ref=f1e600]: © 2026 The Pink Realty. All rights reserved.
          - paragraph [ref=f1e601]: "MahaRERA registered agent: A031332401353"
        - generic [ref=f1e602]:
          - link "Privacy Policy" [ref=f1e603] [cursor=pointer]:
            - /url: /privacy-policy
          - link "Terms & Conditions" [ref=f1e604] [cursor=pointer]:
            - /url: /terms
  - complementary "Quick Actions":
    - link "Chat on WhatsApp" [ref=f1e605] [cursor=pointer]:
      - /url: https://wa.me/918756250303
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import AxeBuilder from '@axe-core/playwright';
  3   | import { siteConfig } from '../src/data/siteConfig.js';
  4   | 
  5   | function makeProperties(count, showOnWebsite = true) {
  6   |   return Array.from({ length: count }, (_, i) => ({
  7   |     _id: `prop-${i + 1}`,
  8   |     slug: `test-property-${i + 1}`,
  9   |     title: `Test Property ${i + 1}`,
  10  |     listingType: 'sale',
  11  |     propertyType: 'apartment',
  12  |     price: 12500000,
  13  |     location: 'Navi Mumbai',
  14  |     bedrooms: 2,
  15  |     bathrooms: 2,
  16  |     areaSqft: 1100,
  17  |     showOnWebsite,
  18  |     featured: i < 3,
  19  |     isPremium: i === 0,
  20  |     images: [],
  21  |   }));
  22  | }
  23  | 
  24  | test.describe('TrustStrip & RERA gating', () => {
  25  |   test('renders valid cells, respects reraVerified, passes 320/768/1280 layout & axe AA in light/dark', async ({ page }) => {
  26  |     const errors = [];
  27  |     page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  28  |     page.on('console', (msg) => {
  29  |       if (msg.type() === 'error' && !msg.text().includes('401') && !msg.text().includes('404')) {
  30  |         errors.push(`console.error: ${msg.text()}`);
  31  |       }
  32  |       if (msg.text().toLowerCase().includes('hydration')) {
  33  |         errors.push(`hydration warning: ${msg.text()}`);
  34  |       }
  35  |     });
  36  | 
  37  |     await page.route('**/api/public/properties*', async (route) => {
  38  |       const url = route.request().url();
  39  |       if (url.includes('isPremium=true')) {
  40  |         await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([makeProperties(1)[0]]) });
  41  |         return;
  42  |       }
  43  |       await route.fulfill({
  44  |         status: 200,
  45  |         contentType: 'application/json',
  46  |         body: JSON.stringify(makeProperties(8, true)),
  47  |       });
  48  |     });
  49  | 
  50  |     for (const theme of ['light', 'dark']) {
  51  |       await page.addInitScript((t) => {
  52  |         localStorage.setItem('theme', t);
  53  |         sessionStorage.setItem('tpr_intro_seen', '1');
  54  |       }, theme);
  55  | 
  56  |       await page.setViewportSize({ width: 320, height: 800 });
  57  |       await page.goto('/');
  58  |       await page.evaluate((t) => {
  59  |         if (t === 'dark') document.documentElement.classList.add('dark');
  60  |         else document.documentElement.classList.remove('dark');
  61  |       }, theme);
  62  | 
  63  |       const section = page.locator('section[aria-label="Key trust indicators"]').first();
  64  |       await section.scrollIntoViewIfNeeded();
  65  |       await expect(section).toBeVisible();
  66  |       await expect(section).toContainText('25+');
  67  |       await expect(section).toContainText('Years of experience');
  68  |       await expect(section).toContainText('properties listed now');
  69  |       await expect(section).toContainText('8', { timeout: 5000 });
  70  |       await expect(section).toContainText('0%');
  71  |       await expect(section).toContainText('Brokerage');
  72  |       await expect(section).not.toContainText('*');
  73  | 
  74  |       if (siteConfig.reraVerified) {
  75  |         await expect(section).toContainText('MahaRERA');
  76  |         await expect(section).toContainText(`Registered agent · ${siteConfig.rera}`);
  77  |         await expect(page.locator('footer')).toContainText(`MahaRERA registered agent: ${siteConfig.rera}`);
  78  |         await expect(page.locator('footer')).not.toContainText('Verify on MahaRERA');
  79  |       } else {
  80  |         await expect(page.locator('body')).not.toContainText(siteConfig.rera);
  81  |         await expect(section).not.toContainText('MahaRERA');
  82  |       }
  83  | 
  84  |       // Check 320px, 768px, 1280px viewports for horizontal overflow, layout geometry & WCAG AA contrast
  85  |       for (const width of [320, 768, 1280]) {
  86  |         await page.setViewportSize({ width, height: 800 });
  87  |         await page.waitForTimeout(150);
  88  |         const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
> 89  |         expect(overflow, `Overflow at ${width}px in ${theme}`).toBe(false);
      |                                                                ^ Error: Overflow at 768px in dark
  90  | 
  91  |         const geometry = await section.evaluate((sec) => {
  92  |           const card = sec.firstElementChild?.firstElementChild;
  93  |           const cardRect = card.getBoundingClientRect();
  94  |           const grid = card.querySelector('.grid');
  95  |           const cellInners = Array.from(grid.children).map((c) => c.firstElementChild);
  96  |           const cellRects = cellInners.map((el) => el.getBoundingClientRect());
  97  |           const values = cellInners.map((el) => {
  98  |             const valEl = el.querySelector('.font-heading');
  99  |             const rect = valEl.getBoundingClientRect();
  100 |             const lh = parseFloat(getComputedStyle(valEl).lineHeight);
  101 |             return { height: rect.height, lineHeight: lh };
  102 |           });
  103 |           return {
  104 |             cardWidth: cardRect.width,
  105 |             cellRects,
  106 |             values,
  107 |           };
  108 |         });
  109 | 
  110 |         expect(geometry.cardWidth).toBeLessThanOrEqual(1100);
  111 |         for (const v of geometry.values) {
  112 |           expect(v.height).toBeLessThanOrEqual(v.lineHeight * 1.4);
  113 |         }
  114 | 
  115 |         if (width < 640) {
  116 |           expect(geometry.cellRects[1].top).toBeGreaterThan(geometry.cellRects[0].top + 10);
  117 |         } else {
  118 |           const heights = geometry.cellRects.map((r) => Math.round(r.height));
  119 |           expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(2);
  120 |           expect(Math.abs(geometry.cellRects[0].top - geometry.cellRects[1].top)).toBeLessThanOrEqual(2);
  121 |         }
  122 | 
  123 |         const axe = await new AxeBuilder({ page }).include('section[aria-label="Key trust indicators"]').analyze();
  124 |         expect(axe.violations, `Axe violations at ${width}px in ${theme}`).toEqual([]);
  125 |       }
  126 |     }
  127 | 
  128 |     expect(errors).toEqual([]);
  129 |   });
  130 | 
  131 |   test('hides live count cell when count < minListingsToShow or API fails/empty, without caching errors or empty results', async ({ page }) => {
  132 |     let mode = 'error';
  133 |     await page.route('**/api/public/properties*', async (route) => {
  134 |       const url = route.request().url();
  135 |       if (url.includes('isPremium=true')) {
  136 |         await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([]) });
  137 |         return;
  138 |       }
  139 |       if (mode === 'error') {
  140 |         await route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ message: 'Server error' }) });
  141 |       } else if (mode === 'empty') {
  142 |         await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([]) });
  143 |       } else if (mode === 'belowMin') {
  144 |         await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(makeProperties(4, true)) });
  145 |       } else {
  146 |         await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(makeProperties(9, true)) });
  147 |       }
  148 |     });
  149 | 
  150 |     await page.addInitScript(() => sessionStorage.setItem('tpr_intro_seen', '1'));
  151 |     await page.goto('/');
  152 |     const section = page.locator('section[aria-label="Key trust indicators"]').first();
  153 |     await section.scrollIntoViewIfNeeded();
  154 |     await expect(section).toBeVisible();
  155 |     await expect(section).toContainText('25+');
  156 |     await expect(section).toContainText('0%');
  157 |     await expect(section).not.toContainText('properties listed now');
  158 | 
  159 |     mode = 'empty';
  160 |     await page.reload();
  161 |     await section.scrollIntoViewIfNeeded();
  162 |     await expect(section).not.toContainText('properties listed now');
  163 | 
  164 |     mode = 'belowMin';
  165 |     await page.reload();
  166 |     await section.scrollIntoViewIfNeeded();
  167 |     await expect(section).not.toContainText('properties listed now');
  168 | 
  169 |     mode = 'valid';
  170 |     await page.reload();
  171 |     await section.scrollIntoViewIfNeeded();
  172 |     await expect(section).toContainText('properties listed now');
  173 |     await expect(section).toContainText('9', { timeout: 5000 });
  174 |   });
  175 | 
  176 |   test('About and Terms pages respect reraVerified and have no hardcoded legacy stats', async ({ page }) => {
  177 |     await page.route('**/api/public/properties*', async (route) => {
  178 |       await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(makeProperties(7, true)) });
  179 |     });
  180 | 
  181 |     await page.goto('/about-us');
  182 |     await expect(page.locator('body')).not.toContainText('10 years');
  183 |     await expect(page.locator('body')).not.toContainText('500+');
  184 |     await expect(page.locator('body')).not.toContainText('1000+');
  185 |     const aboutStrip = page.locator('section[aria-label="Key trust indicators"]').first();
  186 |     await aboutStrip.scrollIntoViewIfNeeded();
  187 |     await expect(aboutStrip).toContainText('25+');
  188 | 
  189 |     await page.goto('/terms');
```