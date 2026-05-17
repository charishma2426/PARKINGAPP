document.addEventListener('DOMContentLoaded', () => {
    const TOTAL_SPOTS = 30;
    let spots = [];
    let selectedSpotId = null;

    // DOM Elements
    const gridContainer = document.getElementById('parking-grid');
    const totalSpotsEl = document.getElementById('total-spots');
    const availableSpotsEl = document.getElementById('available-spots');
    const occupiedSpotsEl = document.getElementById('occupied-spots');
    
    const modal = document.getElementById('booking-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const btnConfirm = document.getElementById('btn-confirm');
    const btnCancel = document.getElementById('btn-cancel');

    // Initialize spots
    function init() {
        for (let i = 1; i <= TOTAL_SPOTS; i++) {
            // Randomly assign some spots as occupied for demo purposes
            const isOccupied = Math.random() > 0.7;
            spots.push({
                id: i,
                status: isOccupied ? 'occupied' : 'available'
            });
        }
        renderGrid();
        updateDashboard();
    }

    // Render the parking grid
    function renderGrid() {
        gridContainer.innerHTML = '';
        spots.forEach(spot => {
            const spotEl = document.createElement('div');
            spotEl.className = `spot ${spot.status}`;
            if (selectedSpotId === spot.id) {
                spotEl.classList.add('selected');
            }
            
            spotEl.dataset.id = spot.id;
            
            const spotIdEl = document.createElement('span');
            spotIdEl.className = 'spot-id';
            // Format ID as A1, A2 etc based on row
            const row = String.fromCharCode(65 + Math.floor((spot.id - 1) / 10));
            const num = ((spot.id - 1) % 10) + 1;
            spotIdEl.textContent = `${row}${num}`;

            const iconEl = document.createElement('span');
            iconEl.className = 'spot-icon';
            iconEl.innerHTML = spot.status === 'occupied' ? '🚗' : 'P';

            spotEl.appendChild(spotIdEl);
            spotEl.appendChild(iconEl);

            spotEl.addEventListener('click', () => handleSpotClick(spot));
            
            gridContainer.appendChild(spotEl);
        });
    }

    // Update dashboard statistics
    function updateDashboard() {
        const available = spots.filter(s => s.status === 'available').length;
        const occupied = spots.filter(s => s.status === 'occupied').length;
        
        totalSpotsEl.textContent = TOTAL_SPOTS;
        availableSpotsEl.textContent = available;
        occupiedSpotsEl.textContent = occupied;

        // Add small animation
        [totalSpotsEl, availableSpotsEl, occupiedSpotsEl].forEach(el => {
            el.style.transform = 'scale(1.2)';
            setTimeout(() => el.style.transform = 'scale(1)', 200);
        });
    }

    // Handle spot interaction
    function handleSpotClick(spot) {
        selectedSpotId = spot.id;
        renderGrid(); // Update selection visual
        
        if (spot.status === 'available') {
            openModal(
                'Book Spot', 
                `Would you like to book parking spot ${getFormattedId(spot.id)}?`,
                'Confirm Booking'
            );
        } else {
            openModal(
                'Release Spot', 
                `Would you like to free up parking spot ${getFormattedId(spot.id)}?`,
                'Release Spot'
            );
        }
    }

    // Utility to get A1, B2 formatted ID
    function getFormattedId(id) {
        const row = String.fromCharCode(65 + Math.floor((id - 1) / 10));
        const num = ((id - 1) % 10) + 1;
        return `${row}${num}`;
    }

    // Modal logic
    function openModal(title, desc, confirmText) {
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        btnConfirm.textContent = confirmText;
        
        if (title === 'Release Spot') {
            btnConfirm.style.backgroundColor = 'var(--spot-occupied)';
        } else {
            btnConfirm.style.backgroundColor = 'var(--accent-primary)';
        }

        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
        selectedSpotId = null;
        renderGrid();
    }

    btnCancel.addEventListener('click', closeModal);
    
    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Handle confirm action
    btnConfirm.addEventListener('click', () => {
        if (!selectedSpotId) return;
        
        const spotIndex = spots.findIndex(s => s.id === selectedSpotId);
        if (spotIndex !== -1) {
            const currentStatus = spots[spotIndex].status;
            spots[spotIndex].status = currentStatus === 'available' ? 'occupied' : 'available';
            
            updateDashboard();
        }
        
        closeModal();
    });

    // Initialize the app
    init();
});
