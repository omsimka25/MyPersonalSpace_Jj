function sayHello(){
    alert ("Hello Mga Panget");
    console.log("Js is running!");
}
function changeBackground(){
    const colors = ["#f0f0f0","#ffe4e1","#e6ffe6", "#e6f0ff","#fff0b3"];
    const randomColor = colors [Math.floor(Math.random()*colors.length)]
    document.body.style.background = randomColor;
}
function changeText(){
    const para = document.getElementById ("message");
    para.textContent = "Happy Holidays!";
    if(para) {
        para.textContent = "Merry Christmas!";
    }else {
        console.error("Patawad Muna!");
    }
}