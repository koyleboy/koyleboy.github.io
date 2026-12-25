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
                    currentPageLink.onclick = () => {
                        return false;
                    };
                }
            })
            .catch(error => {
                console.error('error loading the navbar: ', error);
            });
    }
}
customElements.define('nav-bar', navbar);

const elements = document.body.querySelectorAll('main > *');
const transitionStyle = document.createElement('style');

elements.forEach((e, i) => {
    e.style.viewTransitionName = `element${i}`;
});

transitionStyle.textContent = [...elements].map((_, i) => `
::view-transition-new(element${i}) {
    animation: slide-in 0.6s ease-out;
    animation-delay: ${i * 0.08}s;
    animation-fill-mode: forwards;
}
::view-transition-old(element${i}) {
    animation: slide-out 0.4s cubic-bezier(0.36, 0, 0.66, -0.2);
    animation-delay: ${i * 0.08}s;
    animation-fill-mode: forwards;
}
`).join('\n');

document.head.appendChild(transitionStyle);

fetch('/footer.html')
    .then(response => response.text())
    .then(html => {
        document.body.main.innerHTML += html;
    })
    .catch(error => {
        console.error('error loading the footer: ', error)
    });