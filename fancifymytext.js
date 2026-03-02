function callAlert(){
    alert("Hello, world!");
}

function makeBigger(){
    document.getElementById('TextBox').style.fontSize = '24px';
}

function makeFancy(){
    document.getElementById('TextBox').style.fontWeight = 'bold';
    document.getElementById('TextBox').style.color = 'blue';
    document.getElementById('TextBox').style.textDecoration = 'underline';
}

function makeNormal(){
    document.getElementById('TextBox').style.fontWeight = 'normal';
    document.getElementById('TextBox').style.color = 'black';
    document.getElementById('TextBox').style.textDecoration = '';
}

function makeMoo(){
    let text = document.getElementById('TextBox').value;
    let textSplit = text.split(".");
    text = textSplit.join("-Moo ");
    document.getElementById('TextBox').value = text.toUpperCase();
}