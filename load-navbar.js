class navbar extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        fetch('/navbar.html')
            .then(response => response.text())
            .then(html => {
                this.innerHTML = html;
            })
            .catch(error => {
                console.error('error loading the navbar:', error);
            });
    }
}
customElements.define('nav-bar', navbar);
