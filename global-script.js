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
                    currentPageLink.href = "";
                }
            })
            .catch(error => {
                console.error('error loading the navbar:', error);
            });
    }
}
customElements.define('nav-bar', navbar);

document.querySelectorAll('main > *').forEach((e, i) => {
    e.style.viewTransitionName = `element${i}`;
    e.style.setProperty("--page-transition-delay", `${i * 0.08}s`)
});