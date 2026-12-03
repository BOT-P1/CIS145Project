function calculate() {
    let price1 = document.getElementById("price1").value;
    let price2 = document.getElementById("price2").value;
    let quantity1 = document.getElementById("quantity1").value;
    let quantity2 = document.getElementById("quantity2").value;

    let total = price1 * quantity1 + price2 * quantity2;
    
    document.getElementById("final").innerHTML = "Total Cost: $" + total.toFixed(2);

    if(total > 100){
        document.getElementById("total2").innerHTML = "Your bill is over $100!"
    }
    else if(total > 10){
        document.getElementById("total2").innerHTML = "Your bill is over $10"}
    else{
        document.getElementById("total2").innerHTML = " ";            
    }
}

function clearAll() {
    document.getElementById("price1").value = " ";
    document.getElementById("price2").value = " ";
    document.getElementById("quantity1").value = " ";
    document.getElementById("quantity2").value = " ";
    document.getElementById("final").innerHTML = "Total Cost: $0.00";
    document.getElementById("total2").innerHTML = " ";    
}
