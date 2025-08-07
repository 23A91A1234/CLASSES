var cards = [
    {
        "Image" : "",
        "Price" : 1200,
        "Brand" : "Zudio"
    },
    {
        "Image" : "",
        "Price" : 750,
        "Brand" : "Puma"
    },
    {
        "Image" : "",
        "Price" : 800,
        "Brand" : "Lenskart"
    },
    {
        "Image" : "",
        "Price" : 7000,
        "Brand" : "Lenovo"
    }
]
var MyCards = cards.map(ele => {
    return `<div class="Cards-wrapper">
                <div class="card">
                    <div class="image-section">
                    <img src = "./23A91A0534.jpg" />
                </div>
                <div class="Info-section">
                    <div class="price">Price: ${ele.Price}</div>
                    <div class="brand">Brand: ${ele.Brand}</div>
                </div>
            </div>
        </div>`

})
MyCards = MyCards.join(" ");
var parent = document.getElementsByClassName("class-parent")[0];
parent.innerHTML = MyCards;