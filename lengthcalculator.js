const btn= document.getElementById("calculate-button")
const output = document.getElementById("result");

btn.addEventListener("click" , function() {
    let store = document.getElementById("input-text").value;
    output.innerHTML = store.length;
});