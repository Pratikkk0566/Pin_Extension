// Fetch and display pins
async function loadPins() {
  try {
    const response = await fetch('/api/pins');
    const pins = await response.json();
    
    const grid = document.getElementById('pins-grid');
    const emptyState = document.getElementById('empty-state');
    
    if (pins.length === 0) {
      emptyState.style.display = 'block';
      grid.style.display = 'none';
      return;
    }
    
    emptyState.style.display = 'none';
    grid.style.display = 'grid';
    grid.innerHTML = '';
    
    pins.forEach(pin => {
      const card = createPinCard(pin);
      grid.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading pins:', error);
  }
}

// Create a pin card element
function createPinCard(pin) {
  const card = document.createElement('div');
  card.className = 'pin-card';
  
  const date = new Date(pin.savedAt).toLocaleDateString();
  
  card.innerHTML = `
    <img src="${pin.imageUrl}" alt="${pin.title}" class="pin-image" loading="lazy">
    <div class="pin-info">
      <div class="pin-title">${pin.title}</div>
      <div class="pin-date">Saved on ${date}</div>
      <div class="pin-actions">
        <button class="btn btn-view" onclick="viewPin('${pin.pinUrl}')">View on Pinterest</button>
        <button class="btn btn-delete" onclick="deletePin('${pin.id}')">Delete</button>
      </div>
    </div>
  `;
  
  return card;
}

// View pin on Pinterest
function viewPin(url) {
  if (url) {
    window.open(url, '_blank');
  }
}

// Delete a pin
async function deletePin(id) {
  if (!confirm('Are you sure you want to delete this pin?')) {
    return;
  }
  
  try {
    await fetch(`/api/pins/${id}`, { method: 'DELETE' });
    loadPins(); // Reload the grid
  } catch (error) {
    console.error('Error deleting pin:', error);
  }
}

// Load pins when page loads
loadPins();

// Refresh every 30 seconds to catch new pins
setInterval(loadPins, 30000);
