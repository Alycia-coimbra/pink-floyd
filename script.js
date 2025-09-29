const music = document.getElementById('backgroundMusic');
        const musicControl = document.getElementById('musicControl');

        // Start muted to comply with browser autoplay policies
        music.muted = true;

        musicControl.addEventListener('click', () => {
            if (music.paused || music.muted) {
                music.muted = false;
                music.play();
                musicControl.textContent = 'Pause Music';
            } else {
                music.pause();
                musicControl.textContent = 'Play Music';
            }
        });