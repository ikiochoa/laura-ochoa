// Visitor statistics with Umami Cloud (https://umami.is): no cookies, no personal data.
// Only Laura can see the dashboard, by logging in at https://cloud.umami.is.
//
// TODO(Laura): after adding the site in Umami, paste its "Website ID" here.
// The ID is not a secret: it ends up in every page, like in any website using Umami.
// While it is empty, no tracking code is added to the site at all.
export const analytics = {
  umamiWebsiteId: '',
  scriptUrl: 'https://cloud.umami.is/script.js',
  // Visits are only counted on these addresses, so local test builds never show up.
  // Add your own domain here when you move (lauraochoa.ch or lauraochoa.com are ready).
  domains: [
    'ikiochoa.github.io',
    'laura-ochoa.netlify.app',
    'lauraochoa.ch',
    'www.lauraochoa.ch',
    'lauraochoa.com',
    'www.lauraochoa.com',
  ],
};
