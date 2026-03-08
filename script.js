let list = document.querySelectorAll('.item')
let next = document.getElementById('next')
let prev = document.getElementById('prev')


let count = list.length // 3 itens
let active = 0 // 0,1,2

next.onclick = () => { // estou tirando um item para por em outro (x) lugar.
    let activeOld = document.querySelector('.active')
    activeOld.classList.remove('active')


    active = active >= count -1 ? 0 : active + 1 // se o active for maior ou igual a 2, ele volta para 0, senão ele soma mais um.
    list[active].classList.add('active') 
}

prev.onclick = () => {
    let activeOld = document.querySelector('.active')
    activeOld.classList.remove('active')

    active = active >= count -1 ? 0 : active + 1 // se o active for maior ou igual a 2, ele volta para 0, senão ele soma mais um.
    list[active].classList.add('active')
}

