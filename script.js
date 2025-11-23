var superheroes = ["superhero.jpg","superhero1.jpg", "superhero2.jpg"];
var i = 0;
function button_clicked(){
    i++;
    document.getElementById("image").src = superheroes[i % 3];
}