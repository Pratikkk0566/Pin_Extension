// This script runs on Pinterest pages and detects when you save pins

console.log('Pinterest Organizer extension loaded on:', window.location.href);

// Function to send pin data to your backend via background script
async function sendPinToBackend(pinData) {
  console.log('Sending pin to backend:', pinData);
  
  // Send message to background script which will make the API call
  chrome.runtime.sendMessage(
    { action: 'savePin', pinData: pinData },
    (response) => {
      if (chrome.runtime.lastError) {
        console.error('Extension error:', chrome.runtime.lastError);
        showNotification('✗ Extension error - try reloading the extension');
        return;
      }
      
      if (response && response.success) {
        console.log('Pin saved successfully!');
        showNotification('✓ Pin saved to your website!');
      } else {
        console.error('Failed to save pin:', response?.error);
        showNotification('✗ Server not running! Start with: npm start');
      }
    }
  );
}

// Show a notification on the page
function showNotification(message) {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #e60023;
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    font-size: 14px;
  `;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// More aggressive approach - monitor ALL clicks and look for images
document.addEventListener('click', async (event) => {
  const target = event.target;
  
  console.log('Click detected on:', target);
  
  // Look for Save button text in various languages
  const saveTexts = ['Save', 'सहेजें', 'Guardar', 'Enregistrer', 'Salvar'];
  const clickedText = target.textContent || target.innerText || '';
  
  const isSaveButton = saveTexts.some(text => clickedText.includes(text)) ||
                       target.getAttribute('aria-label')?.includes('Save') ||
                       target.closest('[data-test-id*="save"]') ||
                       target.closest('button[type="button"]')?.textContent.includes('Save');
  
  if (isSaveButton) {
    console.log('Save button clicked! Capturing pin...');
    
    // Try to find the image near the clicked element
    setTimeout(() => {
      // Multiple strategies to find the pin image
      let img = target.closest('div')?.querySelector('img');
      
      if (!img) {
        // Look for the largest image on screen
        const allImages = document.querySelectorAll('img');
        let largestImg = null;
        let maxSize = 0;
        
        allImages.forEach(image => {
          const size = image.width * image.height;
          if (size > maxSize && size > 10000) { // Ignore tiny images
            maxSize = size;
            largestImg = image;
          }
        });
        
        img = largestImg;
      }
      
      if (img) {
        const pinData = {
          imageUrl: img.src || img.currentSrc || img.dataset.src,
          title: img.alt || document.title || 'Pinterest Pin',
          pinUrl: window.location.href,
          savedAt: new Date().toISOString()
        };
        
        console.log('Pin data extracted:', pinData);
        sendPinToBackend(pinData);
      } else {
        console.log('Could not find image');
      }
    }, 500);
  }
}, true);
