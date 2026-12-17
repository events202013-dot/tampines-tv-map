/* TV MAP SETTINGS. Change only what is between the quotation marks. */
const SETTINGS = {
  /* The web addresses of your PHONE map. The TV makes its QR codes from these.
     It checks both every 30 seconds. It uses Cloudflare while that works, changes to GitHub
     if Cloudflare stops, and changes back when Cloudflare returns.                          */
  mainSite:   'https://tampines-event-map.chan-tingpeng-asher.workers.dev/',   // CLOUDFLARE
  backupSite: 'https://events202013-dot.github.io/tampines-phone-map/',   // GITHUB

  startLanguage: 'en',        // 'en', 'zh', 'ms' or 'ta'
  resetAfterSeconds: 60,      // the TV goes back to the start when nobody touches it for this long
  gps: []                     // not used by the TV map, leave as it is
};
