let num1 = "";
let num2 = "";
let op = "";

function updateDisplay(text)
{
    document.getElementById("result").innerHTML = text;
}

function number(n)
{
    if(op === "")
    {
        num1 += n;
        updateDisplay(num1);
    }
    else
    {
        num2 += n;
        updateDisplay(num1 + " " + op + " " + num2);
    }
}

function operator(sign)
{
    // No first number entered
    if(num1 === "")
        return;

    // Replace operator if second number hasn't started
    if(op !== "" && num2 === "")
    {
        op = sign;
        updateDisplay(num1 + " " + op);
        return;
    }

    if(num2 !== "")
    {
        calculate();
    }

    op = sign;
    updateDisplay(num1 + " " + op);
}

function calculate()
{
    if(num1 === "" || num2 === "" || op === "")
        return;

    let ans;

    if(op === "+")
    {
        ans = Number(num1) + Number(num2);
    }
    else if(op === "-")
    {
        ans = Number(num1) - Number(num2);
    }
    else if(op === "*")
    {
        ans = Number(num1) * Number(num2);
    }
    else if(op === "/")
    {
        if(Number(num2) === 0)
        {
            updateDisplay("Cannot divide by zero");
            clearValues();
            return;
        }

        ans = Number(num1) / Number(num2);
    }

    updateDisplay(ans);

    num1 = ans.toString();
    num2 = "";
    op = "";
}

function clearValues()
{
    num1 = "";
    num2 = "";
    op = "";
}

function clearData()
{
    clearValues();
    updateDisplay("");
}