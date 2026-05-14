function getEgyptPound() {
    var dollar = document.getElementById("dollarValue").value;
    var result = document.getElementById("egyptValue");
    if (dollar=="") {
        result.innerHTML = "Please Enter Value";
    }
    else if (isNaN(dollar)){
        result.innerHTML = "Please Enter Number";   
    }
    else if (dollar == 0){
        result.innerHTML = "Please Enter value > 0";   
    }
    else if(dollar < 0) {
        result.innerHTML = "Please Enter Positive value";
    }
    else{
        result.innerHTML = dollar *50;   
    }

    return false;
}