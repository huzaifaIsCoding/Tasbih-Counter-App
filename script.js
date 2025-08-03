let countEl = document.getElementById("count-el")
let incrementEl = document.getElementById("increment-el")
let saveEl = document.getElementById("save-el")
let historyEl = document.getElementById("history-el")

let count = 0

function counterUp(){
    count += 1
    countEl.textContent = count
}

function saveCount(){
    let history = count + " - "
    historyEl.textContent += history
    count = 0
    countEl.textContent = count
}