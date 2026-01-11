function btnclick(val){
    document.getElementById("box").value=document.getElementById("box").value+=val;
}

function clearVal(){
    document.getElementById("box").value="";
}
function eqlclick(){
    var text=document.getElementById("box").value;
    var result=eval(text);
    document.getElementById("box").value=result;
}