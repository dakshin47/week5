function addValue(value)
{
    document.getElementById("display").value += value;
}

function clearDisplay()
{
    document.getElementById("display").value = "";
}

function calculate()
{
    var expression = document.getElementById("display").value;

    document.getElementById("display").value = eval(expression);
}