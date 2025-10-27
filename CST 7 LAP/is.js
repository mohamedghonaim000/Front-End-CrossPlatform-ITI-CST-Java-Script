//-----------------one------------
var images = document.images;
console.log(images);
console.log(images[0]);

var images2 = document.querySelectorAll("img");
console.log(images2[1]);

//------------------two---------------
var options = document.querySelectorAll("option");
for (var i = 0; i < options.length; i++) {
    console.log(options[i].text);
}
//------------------three---------------
var tables = document.getElementsByTagName("table")[1];
// var tableTr = tables.getElementsByTagName("tr");
//  console.log(tableTr) ;

//-------------------Four--------------------
var elementWithCalssNamefontBlue = document.getElementsByClassName("fontBlue");
for(var i =0; i<elementWithCalssNamefontBlue.length; i++){
    console.log(elementWithCalssNamefontBlue[i]);
    
}
//---------------Six------------------------------
var tbl = document.getElementsByTagName("table")[1];
// td1=tbl.children[0].children[0].children[0]
// td1.innerHTML = "<a href='http://www.Traning.com'>Training</a>"

//-------------------seven------------------------
var images = document.images;
// images[images.length-1].style.border="solid pink 2px";

//--------------------eight--------------------------
// function ShowCheked(){
//     var formData = document.querySelector("form[name='userData']");
//     var chek = formData.querySelectorAll("input[type='checkbox']");
//     for (let i = 0; i < chek.length; i++) {
//         if (chek[i].checked) {
//             alert(chek[i].value);
//         }
//     }
// }

//----------------------nine----------------------------
// var example = document.getElementById("Example");
// example.style.backgroundColor = "Pink";

//-----------------------Ten------------------------------
var image = document.querySelector("img")
var next =document.querySelector("#next")
var prev = document.querySelector("#prev")
var stop = document.querySelector("#stop")
var slideShow = document.querySelector("#slideshow")
 var counter = 1;

next.addEventListener('click' ,function(){
    if (counter>6) {
        counter=1;
    }
    image.src="./Images/"+counter+".png";
    counter++;
} );
prev.addEventListener('click' ,function(){
    if (counter<1) {
        counter=6;
    }
    image.src="./Images/"+counter+".png";
    counter--;
} );

slideShow.addEventListener('click' ,function(){
   var id =setInterval(() => {
    if (counter>6) {
        counter=1;
    }
    image.src="./Images/"+counter+".png";
    counter++;
    stop.addEventListener('click' ,function (){
        clearInterval(id);
    } )
}, 500);
} );








