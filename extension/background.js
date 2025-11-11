// Background script to handle API requests
// This runs in the extension context and can make requests to localhost

console.log('Pinterest Organizer background script loaded');

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'savePin') {
    console.log('Received save pin request:', request.pinData);
    
    // Make the API request from background script
    fetch('http://localhost:3001/api/pins', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request.pinData)
    })
    .then(response => response.json())
    .then(data => {
      console.log('Pin saved successfully:', data);
      sendResponse({ success: true, data: data });
    })
    .catch(error => {
      console.error('Error saving pin:', error);
      sendResponse({ success: false, error: error.message });
    });
    
    // Return true to indicate we'll send response asynchronously
    return true;
  }
});
