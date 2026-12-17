const getAllButtons = document.querySelectorAll('.ripple-effect');



getAllButtons.forEach(btn => {
    btn.addEventListener('click', (event) => {
        console.log(event.clientX, event.target.offsetLeft, event.clientY, event.target.offsetTop);
        
        let xCoordinatValue = event.clientX - event.target.offsetLeft;
        let yCoordinatValue = event.clientY - event.target.offsetTop;

        let rippleElement = document.createElement('span');
        rippleElement.style.left = `${xCoordinatValue}px`;
        rippleElement.style.top = `${yCoordinatValue}px`;

        btn.appendChild(rippleElement);

        window.setTimeout(() => {
            rippleElement.remove();
        }, 500);
    })
})