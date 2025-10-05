import lista from '/data.js'
let menu = document.querySelector(".menu")
let close = document.querySelector(".close")
let nav_mobile = document.getElementById("nav_mobile")
let card_review = document.querySelector(".review_card")
let arrow_left = document.getElementById("arrow_left")
let arrow_right = document.getElementById("arrow_right")
menu.addEventListener("click", ()=>{
    nav_mobile.style.transform="translateX(0%)"
})

close.addEventListener("click", ()=>{
    nav_mobile.style.transform="translateX(100%)"
})

let nav = document.getElementById("nav")

let lastScroll = 0;
window.addEventListener("scroll", ()=>{
    let currentScroll = window.scrollY
    if(currentScroll > lastScroll){
        nav.style.top = "-85px"
    } 
    else{
        nav.style.top = "0"
    }
    lastScroll = currentScroll
})
let currentIndex = 0
console.log(lista[1])
function afiseazaPersoana(currentIndex){
    card_review.innerHTML=`<div class="header_card">
                    <img class="persoana1" src=${lista[currentIndex].imagine} alt=${lista[currentIndex].name}>
                    <div>
                        <h2 class="nume_persoana1">${lista[currentIndex].name}</h2>
                        <p class="data_persoana1">${lista[currentIndex].data}</p>
                    </div>
                </div>
                <p class="stelute">${lista[currentIndex].stelute}</p>
                <p class="descriere">${lista[currentIndex].descriere}</p>`
}
arrow_right.addEventListener("click", ()=>{
    currentIndex++;
    if(currentIndex>5){
        currentIndex=0
    }
    afiseazaPersoana(currentIndex)
})

arrow_left.addEventListener("click", ()=>{
    currentIndex--;
    if(currentIndex<0){
        currentIndex=5
    }
    afiseazaPersoana(currentIndex)
})

let shop = document.getElementById("shop")

async function afisareShop(){
    let raspuns=await fetch("https://dummyjson.com/products?limit=100")
    let date =await raspuns.json()
    date = date.products
    console.log(date)
    date.map(produs => {
        let card = document.createElement("div")
        card.className="card_produs"
        card.innerHTML = `
        <div class="produs_img_wrap">
            <img src=${produs.images[0]} alt=${produs.title} class="produs_img">
        </div>
        <h3 class="produs_title">${produs.title}</h3>
        <h1 class="produs_price">${produs.price} $</h1>
        <button class="produs_btn" >Add to Cart</button>
        `
let btn = card.querySelector(".produs_btn")
btn.addEventListener("click", ()=>addToCart(produs))

    shop.appendChild(card)
    })
}
afisareShop()

let close2 = document.querySelector(".close2")
let cart_icon = document.querySelector(".cart_icon")
let cart = document.querySelector("#cart")

close2.addEventListener("click", ()=>{
    cart.style.transform="translateX(100%)"
})

cart_icon.addEventListener("click", ()=>{
    cart.style.transform="translateX(0%)"
})
let cart_length = document.querySelector(".cart_length")
let total = 0
let produseCart = []
let total2 = document.querySelector(".total2")
function addToCart(produs){
    produseCart.push(produs)
    console.log(produseCart)
    displayCart(produs)
    cart_length.textContent=produseCart.length
    total2.textContent=`Total: ${total.toFixed(2)}$`
}
let cart_body = document.querySelector(".cart")
let h1 = document.createElement("h1")
h1.id="total"

function displayCart(produs){


    
    produseCart.map(p=>{
        total+=p.price
        let div = document.createElement("div")
        div.className="p_produs"
        div.innerHTML=`
         <div class="p_img_wrap">
            <img src=${p.images[0]} alt=${p.title} class="p_img">
        </div>
        <div class="p_info">
            <h3 class="p_title">${p.title}</h3>
            <div class="initial_price_wrap">
                <p class="initial_price">${(p.price * p.discountPercentage / 100 + p.price).toFixed(2)}$</p>
                <p class="discount">- ${(p.price * p.discountPercentage / 100).toFixed(2)}$</p>
            </div>
            <h1 class="p_price">${p.price.toFixed(2)} $</h1>
        </div>
        `
        cart_body.appendChild(div)
    })
    h1.textContent=`Total: ${total.toFixed(2)}$`
    cart_body.appendChild(h1)
    
}  
let close4 = document.querySelector(".a2")
let close3 = document.querySelector(".close3")
let btn_cumpara = document.querySelector(".cumpara")
let modal_pay = document.querySelector("#modal_p")
btn_cumpara.addEventListener("click", ()=>{
    modal_pay.style.display="flex"
    cart.style.transform="translateX(100%)"
})
close3.addEventListener("click", ()=>{
    modal_pay.style.display="none"
})
close4.addEventListener("click", ()=>{
    modal_pay.style.display="none"
})
