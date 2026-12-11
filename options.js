// Save settings to Chrome sync storage
function saveSkipSettings() {
  chrome.storage.sync.set({
    enabled: document.getElementById('autoSkip').checked,
    customSelectors: parseInt(document.getElementById('customSelectorInput').value, 10)
  }, () => {
    console.log('Skip settings saved successfully.');
  });
}