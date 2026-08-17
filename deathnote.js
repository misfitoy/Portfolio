const nameInput = document.getElementById('nameInput');
const writtenNames = document.getElementById('writtenNames');

// Keep existing sound setup
const penSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2405/2405-preview.mp3'); 
const heartbeatSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2288/2288-preview.mp3');
penSound.volume = 0.6;
heartbeatSound.volume = 0.8;

// Keep track of active eliminations
let activeEliminationsCount = 0;

nameInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        const nameText = nameInput.value.trim();

        if (nameText !== '') {
            penSound.currentTime = 0;
            penSound.play().catch(err => console.log('Audio playback waiting for interaction.'));

            const li = document.createElement('li');
            li.textContent = nameText;
            writtenNames.appendChild(li);

            nameInput.value = '';
            writtenNames.scrollTop = writtenNames.scrollHeight;

            // --- Amplify Ryuk State: Activation ---
            activeEliminationsCount++;
            document.body.classList.add('elimination-active'); // Ryuk gets darker

            setTimeout(() => {
                li.classList.add('eliminated');
                heartbeatSound.currentTime = 0;
                heartbeatSound.play().catch(err => console.log('Audio playback prevented.'));
                
                // --- Amplify Ryuk State: Deactivation ---
                activeEliminationsCount--;
                if (activeEliminationsCount <= 0) {
                    document.body.classList.remove('elimination-active'); // Ryuk fades slightly back
                }
            }, 40000); // 40 seconds
        }
    }
});