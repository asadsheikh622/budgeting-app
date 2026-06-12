function output() {
    var input = document.getElementById("budget-input")
    var dikhao = document.getElementById("span1")
    dikhao.innerHTML = input.value
}

function secondoutput() {
    var input = document.getElementById("budget-input")
    var input1 = document.getElementById("expense-input")
    var input2 = document.getElementById("expense-input1")
    var dikhaodosra = document.getElementById("span2")
    var ab = document.getElementById("item1").innerHTML = input2.value
    var abc = document.getElementById("item2").innerHTML = input1.value
    dikhaodosra.innerHTML = input1.value
    var total = document.getElementById("span3")
    total.innerHTML = input.value - input1.value
    input.value = ""
    input1.value = ""
    input2.value = ""
    addExpense()
}

function addExpense() {

    var asad = document.getElementById("expense-list");

}

function upt() {
    var arfa = document.getElementById("item1")
    var asma = document.getElementById("item2")
    var input1 = document.getElementById("expense-input").value = asma.innerHTML;
    var input2 = document.getElementById("expense-input1").value = arfa.innerHTML;
    // console.log("clicked")
}

function dlt() {
    document.getElementById("expense-list").remove()
}
