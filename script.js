function changeImage() {

    var character = document.getElementById("character").value;

    var image = document.getElementById("displayImage");

    image.src = "images/" + character + ".jpg";

}