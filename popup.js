// Load saved settings when the popup opens
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.sync.get({
    enabled: true,
    customSelectors: []
  }, (items) => {
    document.getElementById('autoSkip').checked = items.enabled;
    document.getElementById('customSelectorInput').value = items.customSelectors.join(', ');
  });
});

// Save settings when the Save button is clicked
document.getElementById('saveBtn').addEventListener('click', () => {
  const isEnabled = document.getElementById('autoSkip').checked;
  const rawText = document.getElementById('customSelectorInput').value;

  // Split comma-separated text into a clean array of selectors
  const customSelectors = rawText
    .split(',')
    .map(s => s.trim())
    .filter(s => s.length > 0);

  chrome.storage.sync.set({
    enabled: isEnabled,
    customSelectors: customSelectors
  }, () => {
    const status = document.getElementById('status');
    status.textContent = 'Settings saved!';
    setTimeout(() => { status.textContent = ''; }, 1500);
  });
});