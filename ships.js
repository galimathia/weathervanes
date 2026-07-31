(function () {
    const container = document.querySelector('.ships');
    if (!container) return;

    function createShip() {
        const element = document.createElement('span');

        container.appendChild(element);

        let x = 0;
        let y = 0;

        function animate() {
            x += 1;
            y += 1;

            element.style.transform = `translate(${x}px, ${y}px)`;
            requestAnimationFrame(animate);
        }
        
        animate();
    }

    const interval = 1000;
    const handle = setInterval(createShip, interval);

}) ();