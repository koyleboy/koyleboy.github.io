class navbar extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        fetch('/navbar.html')
            .then(response => response.text())
            .then(html => {
                this.innerHTML = html;
                const currentPage = window.location.pathname;
                const currentPageLink = this.querySelector(`a[href="${currentPage}"]`);
                if (currentPageLink) {
                    currentPageLink.parentElement.classList.add('active');
                    currentPageLink.onclick = 'return false;';
                }
            })
            .catch(error => {
                console.error('error loading the navbar:', error);
            });
    }
}
customElements.define('nav-bar', navbar);

const transitionStyles = document.createElement('style');
const elements = document.querySelectorAll('main > *');

elements.forEach((e, i) => {
    e.style.viewTransitionName = `element${i}`;
});

transitionStyles.textContent = [...elements].map((_, i) => `
::view-transition-new(.main) {
    animation: slide-in 0.8s ease-in-out;
    animation-delay: ${i * 0.08}s;
}
::view-transition-old(.main) {
    animation: slide-out 0.8s ease-in-out;
    animation-delay: ${i * 0.08}s;
}
`).join('\n');

document.head.appendChild(transitionStyles);