document.addEventListener('DOMContentLoaded', () => {
    console.log('Budget Planner App Initialized');
    
    const getStartedBtn = document.getElementById('get-started-btn');
    
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            alert('Welcome! Let\'s start planning your budget.');
            // Logic to switch to dashboard view will go here
        });
    }
});
