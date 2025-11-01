const input = document.getElementById("input");
const imgBox = document.getElementById("imgBox");
const qrImg = document.getElementById("qrImg")
const submit = document.getElementById("code");
async function generateQR(){
    if (!input.value.trim()) {
        alert("Please enter some text to generate a QR code.");
        return;
    }
    
    const qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${input.value}`;
    try{
        const response = await fetch(qrURL);
        if (!response.ok) {
            throw new Error(`Failed to fetch QR code: ${response.status}`);
        }
        qrImg.src = qrURL;
        imgBox.classList.add("show-img");
    }
    catch (error) {
        console.error("QR generation failed:", error);
        alert("Failed to generate QR code. Please try again later.");
    }
}

submit.addEventListener("click", generateQR)
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") generateQR();
});