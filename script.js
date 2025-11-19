let personagem =document.querySelector('#personagem')
let quadrado =document.querySelector('#quadrado')

function pular(){
    if (personagem.classList != 'animar'){
        personagem.classList.add('animar')
    }

    setTimeout(function(){
        personagem.classList.remove('animar')
    }, 500)
}

var testarColisao = setInterval(function(){

    var TopoPersonagem = parseInt(
        window.getComputedStyle(personagem).getPropertyValue('top')
    )
    var  EsquerdaQuadrado = parseInt(
        window.getComputedStyle(quadrado).getPropertyValue('left')
    ) 
    if(EsquerdaQuadrado < 20 && EsquerdaQuadrado > 0 && TopoPersonagem >= 130){
    quadrado.style.animation = 'nome'
    quadrado.style.display = 'nome'
    alert('Você perdeu!')
    }
},10)