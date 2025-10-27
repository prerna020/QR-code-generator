const input = document.getElementById("input");
const imgBox = document.getElementById("imgBox");
const qrImg = document.getElementById("qrImg")
const submit = document.getElementById("code");
function generateQR(){
    if(input.value.length >0){
        qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${input.value}`;
        imgBox.classList.add("show-img")
    }
    
}

submit.addEventListener("click", generateQR)