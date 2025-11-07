$(document).ready(function(){
  $("main").hide().fadeIn(800);

  $(".card").hover(
    function(){$(this).css("transform","scale(1.05)");},
    function(){$(this).css("transform","scale(1)");}
  );

  $("#contactForm").on("submit",function(e){
    e.preventDefault();
    let name=$("#name").val().trim();
    let email=$("#email").val().trim();
    let message=$("#message").val().trim();
    let valid=true;

    $(".text-danger").text("");
    $("#successMessage").text("");

    if(name===""){
      $("#nameError").text("Please enter your name");
      valid=false;
    }

    if(email===""){
      $("#emailError").text("Please enter your email");
      valid=false;
    }
     else if(!email.includes("@") || !email.includes(".")){
    $("#emailError").text("Invalid email format");
   valid=false;
}


    if(message===""){
      $("#messageError").text("Please enter a message");
      valid=false;
    }

    if(valid){
      $("#successMessage").text("Message sent successfully!");
      alert("Your message has been sent successfully!");
      $("#contactForm")[0].reset();
    }
  });
});
