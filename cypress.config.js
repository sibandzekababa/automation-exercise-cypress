const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://automationexercise.com',
    pageLoadTimeout: 60000, // Gives slow background site resources up to 60s to finish loading cleanly
    blockHosts: [
      '*flashtalking.com',
      '*ad-score.com',
      '*google-analytics.com',
      '*doubleclick.net',
      '*googleadservices.com',
      '*googlesyndication.com',
      '*adtrafficquality.google'
    ],
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser = {}, launchOptions) => {
        if (browser.family === 'chromium' && browser.name !== 'electron') {
          launchOptions.args = launchOptions.args.filter(
            (arg) => arg !== '--enable-automation'
          );
          launchOptions.args.push('--disable-blink-features=AutomationControlled');
          launchOptions.args.push('--no-sandbox');
          launchOptions.args.push('--disable-infobars');
        }
        return launchOptions;
      });
    },
  },
});
