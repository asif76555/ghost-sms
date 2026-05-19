// Initialize Telegram Web App
const tg = window.Telegram.WebApp;
tg.expand();
tg.ready();

// Set theme
tg.setHeaderColor('#1a1a2e');
tg.setBackgroundColor('#1a1a2e');

// Get user info
const user = tg.initDataUnsafe?.user;

// Update UI with user info
window.onload = function() {
    if (user) {
        document.getElementById('userName').textContent = user.first_name || 'User';
    }
    
    // Demo data - real data will come from bot
    document.getElementById('userBalance').textContent = '💰 Balance: $0.00';
    document.getElementById('numbersCount').textContent = '0';
    document.getElementById('refersCount').textContent = '0';
    document.getElementById('userRank').textContent = '🥉 Bronze';
};

// Send action to bot
function sendAction(action) {
    // Haptic feedback
    tg.HapticFeedback.impactOccurred('medium');
    
    // Visual feedback
    event.currentTarget.style.transform = 'scale(0.9)';
    setTimeout(() => {
        event.currentTarget.style.transform = '';
    }, 100);
    
    // Send data to bot
    const data = {
        action: action,
        user_id: user?.id || 0,
        timestamp: Date.now()
    };
    
    tg.sendData(JSON.stringify(data));
    
    // Close web app after sending
    setTimeout(() => {
        tg.close();
    }, 200);
}

// Show alert helper
function showAlert(message) {
    tg.showAlert(message);
}

// Theme integration
tg.onEvent('themeChanged', () => {
    document.body.style.backgroundColor = tg.themeParams.bg_color;
});