window.addEventListener("scroll",function(){
    var scrollvalue = window.scrollY;
    var navbar = this.document.querySelector(".navbar");
    if(scrollvalue>300){
    navbar.setAttribute("class" , "navbar navbar-expand-lg navbar-dark bg-primary")
}else{
    navbar.setAttribute("class" , "navbar navbar-expand-lg navbar-light bg-danger")
}
})

//  document.querySelector("#demo").innerHTML = window.location.href;
//     var x = document.querySelector("#demo").innerHTML = window.location.protocol;
//     var x = document.querySelector("#demo").innerHTML = window.location.hostname;
//     var x = document.querySelector("#demo").innerHTML = window.location.port;
//     var x = document.querySelector("#demo").innerHTML = window.location.pathname;

function getData() {

  document.getElementById("demo").innerHTML = "Done";

}

