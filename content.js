// Default configuration values
const DEFAULT_CONFIG = {
  enabled: true,
  customSelectors: [],
};

// Function to handle clicking skip intro buttons or fast-forwarding
function checkForSkipButtons(config) {
  console.log('config',config)
  // Exit immediately if disabled in storage settings
  if (!config.enabled) return;

  // Common selectors for "Skip Intro" buttons across various streaming sites
  const defaultSelectors = [
    '.skip-intro',
    '.nydp-skip-intro-button',
    'button[data-uia="player-skip-intro"]',
    '.ytp-ad-skip-button',
    'button[aria-label="Skip Intro"]'
  ];
  const defaultRecapSelectors = [
  'button[aria-label="Skip Recap"]'
  ]

  // Combine default selectors with any custom ones saved in storage
  const skipSelectors = [...defaultSelectors, ...(config.customSelectors || [])];
  console.log('skipSelectors', skipSelectors)
  for (const selector of skipSelectors) {
    const button = document.querySelector(selector);
    if (button) {
      // Optional delay before clicking if specified in config
      setTimeout(() => {
        button.click();
        console.log('Auto Intro Skipper: Clicked skip button using selector:', selector);
      }, config.skipDelay || 0);
      return;
    }
  }
}

// Initialize the observer and interval using stored settings
chrome.storage.sync.get(DEFAULT_CONFIG, (config) => {
  // Run the check periodically and observe DOM mutations for dynamically loaded buttons
  const observer = new MutationObserver(() => {
    // Fetch latest storage state on mutation (or use cached config object)
    chrome.storage.sync.get(DEFAULT_CONFIG, (latestConfig) => {
      checkForSkipButtons(latestConfig);
    });
  });

  if (document.body) {
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Also run an interval check as a fallback
  setInterval(() => {
    chrome.storage.sync.get(DEFAULT_CONFIG, (latestConfig) => {
      checkForSkipButtons(latestConfig);
    });
  }, 1000);
});

// Listen for live updates if settings are changed in an options popup
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'sync') {
    console.log('Auto Intro Skipper: Settings updated.');
  }
});