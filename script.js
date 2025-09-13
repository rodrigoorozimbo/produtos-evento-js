const produto = document.getElementById("produto");
const imgProduto = document.getElementById("img-produto");
const infoExtra = document.getElementById ("info-extra");

// troca de imagem ao passar o mouse:
imgProduto.addEventListener("mouseover", () => { imgProduto.src = "https://lojaibyte.vteximg.com.br/arquivos/ids/433162-1200-1200/Console-PlayStation-5-Slim-SSD-1TB-Edicao-Digital---Controle-Dulsense---2-Jogos---1000038914--11.jpg?v=638631471849900000"
})

// mouseout faz algo acontecer ao tirar o cursor de cima do item, é o oposto do cima, eles podem se complementar
imgProduto.addEventListener("mouseout", () => { imgProduto.src ="https://bubblegeek.com.br/media/nintendo-switch-3.webp"
})

produto.addEventListener("mouseover", () => {
    infoExtra.classList.add("mostrar")
    produto.classList.add("mudanca")
})

// classList é uma palavra do DOM que me permite fazer diversas coisas com uma classe

produto.addEventListener("mouseout", ()=>{
    infoExtra.classList.remove("mostrar")
    produto.classList.remove("mudanca")

})