onload = () => {
    // 1. Remove loading state
    document.body.classList.remove("container");

    // 2. Generate Stars
    const starContainer = document.querySelector('.stars');
    if (starContainer) {
        for (let i = 0; i < 100; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            const size = Math.random() * 2 + 1 + 'px';
            star.style.width = size;
            star.style.height = size;
            star.style.top = Math.random() * 100 + '%';
            star.style.left = Math.random() * 100 + '%';
            star.style.setProperty('--duration', Math.random() * 3 + 2 + 's');
            starContainer.appendChild(star);
        }
    }

    // 3. Generate Fireflies
    const fireflyContainer = document.querySelector('.fireflies');
    if (fireflyContainer) {
        for (let i = 0; i < 15; i++) {
            const firefly = document.createElement('div');
            firefly.className = 'firefly';
            firefly.style.left = Math.random() * 100 + '%';
            firefly.style.bottom = '10%';
            firefly.style.animationDelay = Math.random() * 10 + 's';
            firefly.style.setProperty('--duration', Math.random() * 15 + 10 + 's');
            fireflyContainer.appendChild(firefly);
        }
    }

    // 4. Set up Click-to-Shake (Head Only)
    const flowers = document.querySelectorAll('.flower');
    flowers.forEach(flower => {
        const flowerHead = flower.querySelector('.flower__leafs');
        if (flowerHead) {
            flowerHead.addEventListener('click', () => {
                // Reset the animation class
                flowerHead.classList.remove('shake-active');
                // Trigger reflow to allow immediate restart
                void flowerHead.offsetWidth; 
                flowerHead.classList.add('shake-active');
            });
        }
    });
};