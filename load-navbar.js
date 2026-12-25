class navbar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        fetch('/navbar.html')
            .then(response => response.text())
            .then(html => {
                this.shadowRoot.innerHTML = html;
            })
            .catch(error => {
                console.error('error loading the navbar:', error);
            });
    }
}
customElements.define('nav-bar', navbar);
