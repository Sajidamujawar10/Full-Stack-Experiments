function buyNow(){

alert("Welcome to WatchStore!");

}

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank You! We will contact you soon.");

});

}