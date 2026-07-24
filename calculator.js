var first;
var second;

function Add(){
    first = document.getElementById('f').value;
    second = document.getElementById('s').value;

    let result = parseInt(first) + parseInt(second);
    document.getElementById('r').value=result;
}

function Sub(){
    first = document.getElementById('f').value;
    second = document.getElementById('s').value;

    let result = parseInt(first) - parseInt(second);
    document.getElementById('r').value=result;
}

function Mul(){
    first = document.getElementById('f').value;
    second = document.getElementById('s').value;

    let result = parseInt(first) * parseInt(second);
    document.getElementById('r').value=result;
}

function Div(){
    first = document.getElementById('f').value;
    second = document.getElementById('s').value;

    let result = parseInt(first) / parseInt(second);
    document.getElementById('r').value=result;
}