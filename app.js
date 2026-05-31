
var arr =[]

function output() {
    var input = document.getElementById("budget-input")
    var dikhao = document.getElementById("span1")
    dikhao.innerHTML = input.value
}

function secondoutput() {
    var input = document.getElementById("budget-input")
    var input1 = document.getElementById("expense-input")
    var dikhaodosra = document.getElementById("span2")
    dikhaodosra.innerHTML = input1.value
    var total = document.getElementById("span3")
    total.innerHTML = input.value - input1.value
   arr.push(input.value - input1.value)
   console.log(arr)

}
