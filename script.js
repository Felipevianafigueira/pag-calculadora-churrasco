function calcular() {
    let consumo = Number(document.getElementById("consumo").value)
    let npessoa = Number(document.getElementById("qtdepessoas").value)

    let consumototal = (consumo * npessoa) / 1000

    document.getElementById("result").innerText = "Quantidade Total: " + consumototal + "kg"
}