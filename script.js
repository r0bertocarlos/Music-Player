let fileInput = document.getElementById("fileInput");
let audioElement = document.getElementById("audio");


fileInput.addEventListener("change", function() {
    
    let file = this.files[0];
    if (file) {
        let  objectURL = URL.createObjectURL(file);
        audioElement.src =  objectURL;
    }
})