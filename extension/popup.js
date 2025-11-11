// Load saved settings
chrome.storage.sync.get(['backendUrl'], (result) => {
  if (result.backendUrl) {
    document.getElementById('backendUrl').value = result.backendUrl;
  }
});

// Save settings
document.getElementById('save').addEventListener('click', () => {
  const backendUrl = document.getElementById('backendUrl').value || 'http://localhost:3000';
  
  chrome.storage.sync.set({ backendUrl }, () => {
    const status = document.getElementById('status');
    status.textContent = 'Settings saved!';
    status.className = 'status success';
    
    setTimeout(() => {
      status.style.display = 'none';
    }, 2000);
  });
});
