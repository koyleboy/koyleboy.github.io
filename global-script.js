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

fetch('/footer.html')
    .then(response => response.text())
    .then(html => {
        document.body.querySelector("main").innerHTML += html;
    })
    .catch(error => {
        console.error('error loading the footer: ', error)
    });