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
        const main = document.querySelector('main');
        const footer = main.querySelector('footer');
        const a = footer.querySelector('a');
        const img = footer.querySelector('img');

        function onResized() {
            alert("34w87t9efydguishjw3yt4e897reigu");
            if (main.scrollHeight > window.innerHeight) {
                footer.style.display = "none";
            } else {
                footer.style.display = "block";
            }
        }

        onResized();
        window.onresize = onResized;
        a.style.opacity = "0";
        img.style.opacity = "1";

        window.addEventListener("scroll", () => {
            alert("34w87t9efydguishjw3yt4e897reigu");
            if (window.scrollY + window.innerHeight >= document.body.scrollHeight) {
                a.style.opacity = "1";
                img.style.opacity = "0";
            } else {
                a.style.opacity = "0";
                img.style.opacity = "1";
            }
        });
        alert("34w87t9efydguishjw3yt4e897reigu");
    })
    .catch(error => {
        console.error('error loading the footer: ', error)
    });