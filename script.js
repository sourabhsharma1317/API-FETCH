let btn = document.querySelector("button")
let container = document.querySelector(".container")
btn.addEventListener("click", async function() {
        const response = await fetch(" https://fakestoreapi.com/products")
        const data = await response.json()

        container.innerHTML = ""
        data.map((elem) => {
        return (
        container.innerHTML += `<div class="card">
        <img src ="${elem.image}" alt="product image">
        <h2>${elem.title}</h2>
        <p>$${elem.price.toFixed(2)}</p>
        <p>${elem.category}</p>
        </div>`
        )
    });
});