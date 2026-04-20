document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('map-container');
    fetch('assets/teeth-map.svg')
        .then(response => response.text())
        .then(svgText => {
            container.innerHTML = svgText;
            attachClickHandlers();
        });
    function attachClickHandlers() {
        const elems = document.querySelectorAll('[id^="tooth-"], [id^="gum-"]');
        elems.forEach(el => {
            el.addEventListener('click', (e) => {
                const id = e.target.id;
                const fill = e.target.getAttribute('fill');
                if (id.startsWith('tooth-')) {
                    e.target.setAttribute('fill', fill === '#e0e0e0' ? '#ff6666' : '#e0e0e0');
                } else {
                    e.target.setAttribute('fill', fill === '#ffcccc' ? '#ff9999' : '#ffcccc');
                }
            });
        });
    }
});
