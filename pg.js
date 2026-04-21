



function genratePassword(){
    let upper = $(".Upperletter ").prop("checked") ;
let lower =$(".Lowercase ").prop("checked") ;
let numb = $(".number ").prop("checked") ;
let sym = $(".Symbol").prop("checked") ;
let password = "";
let length = $("#lenght").val();
let chars="";
let upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerCase = "abcdefghijklmnopqrstuvwxyz";
let num = "0123456789";
let symbol = "!@#$%^&*";

     if(!upper && !lower && !numb && !sym){
        alert("Please select at least one option!");
        return ""; 
    }
       if(upper) chars += upperCase;
    if(lower) chars += lowerCase;
    if(numb)  chars += num;
    if(sym)   chars += symbol;
 for(let i = 0 ; i <  length ; i++){
    let randNum = Math.floor(Math.random() * chars.length);
    password += chars.substring(randNum , randNum+1);
 }
 $(".gpass").text(password);
 return password;
}


$(".button").click(function(){
    let pass = genratePassword();
    if(pass === "") return;
    $(".internal-info").html(`<h2>Genarated Password : ${pass}</h2>`);
     $(".internal-info").css("padding" , "0");
     $(".button").html("Reload");
          $(".button").off().click(function(){
          location.reload();

          } );

})