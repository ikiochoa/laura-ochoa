// Visitor statistics with Umami Cloud (https://umami.is): no cookies, no personal data.
// Only Laura can see the dashboard, by logging in at https://cloud.umami.is.
//
// The "Website ID" from Laura's Umami account.
// The ID is not a secret: it ends up in every page, like in any website using Umami.
// While it is empty, no tracking code is added to the site at all.
export const analytics = {
  umamiWebsiteId: '1975dd93-28a9-46ac-bca0-66701890fee3',
  scriptUrl: 'https://cloud.umami.is/script.js',
  // Visits are only counted on these addresses, so local test builds never show up.
  // lauraochoa.ch is the main address since December 2026; the others still work or redirect.
  domains: [
    'ikiochoa.github.io',
    'laura-ochoa.netlify.app',
    'lauraochoa.ch',
    'www.lauraochoa.ch',
    'lauraochoa.com',
    'www.lauraochoa.com',
  ],
};
