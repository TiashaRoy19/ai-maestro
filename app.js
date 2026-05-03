const instruments = document.querySelectorAll('.instrument');
const practiceTask = document.getElementById('practiceTask');
const practiceBtn = document.getElementById('practiceBtn');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const streakCount = document.getElementById('streakCount');
const levelCount = document.getElementById('levelCount');

let progress = 45;

instruments.forEach((button) => {
    button.addEventListener('click', () => {
        instruments.forEach((item) => item.classList.remove('active'));
        button.classList.add('active');
        practiceTask.textContent = button.dataset.task;
        progress = 10;
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${progress}% to Level 5`;
        practiceBtn.textContent = 'Start AI Feedback Session';
    });
});

practiceBtn.addEventListener('click', () => {
    practiceBtn.disabled = true;
    practiceBtn.textContent = 'Practicing...';

    const interval = setInterval(() => {
        progress += 10;

        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            practiceBtn.disabled = false;
            practiceBtn.textContent = 'Level Up!';
            levelCount.textContent = 'Lvl 5';
            streakCount.textContent = '13';
            progressText.textContent = '100% - Reached Level 5!';
        } else {
            progressText.textContent = `${progress}% to Level 5`;
        }

        progressFill.style.width = `${progress}%`;
    }, 260);
});
