document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('date-input');
    const calcBtn = document.getElementById('calc-btn');
    const yearsDisplay = document.getElementById('years');
    const monthsDisplay = document.getElementById('months');
    const daysDisplay = document.getElementById('days');
    const resultContainer = document.getElementById('result');
    const errorMsg = document.getElementById('error-msg');

    // Set max date to today
    dateInput.max = new Date().toISOString().split('T')[0];

    calcBtn.addEventListener('click', calculateAge);

    function calculateAge() {
        const birthDateValue = dateInput.value;
        
        if (!birthDateValue) {
            showError('Please select your birth date');
            return;
        }

        const birthDate = new Date(birthDateValue);
        const today = new Date();

        if (birthDate > today) {
            showError('Birth date cannot be in the future');
            return;
        }

        hideError();

        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        // Adjust for negative days
        if (days < 0) {
            months--;
            // Get days in previous month
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }

        // Adjust for negative months
        if (months < 0) {
            years--;
            months += 12;
        }

        displayResult(years, months, days);
    }

    function displayResult(y, m, d) {
        resultContainer.classList.add('show');
        
        animateValue(yearsDisplay, 0, y, 1000);
        animateValue(monthsDisplay, 0, m, 1000);
        animateValue(daysDisplay, 0, d, 1000);
    }

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Ease out quart
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end;
            }
        };
        window.requestAnimationFrame(step);
    }

    function showError(msg) {
        errorMsg.textContent = msg;
        errorMsg.classList.add('visible');
        resultContainer.classList.remove('show');
    }

    function hideError() {
        errorMsg.classList.remove('visible');
    }
});
