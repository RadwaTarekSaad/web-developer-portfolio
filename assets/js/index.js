// ^ Write your JavaScript code here// ============================
var Sections=document.querySelectorAll("section");
var Links=document.querySelectorAll("nav a");



window.addEventListener("scroll",function(){
    scrollSpy();
  
})
scrollSpy();
function scrollSpy(){
      var currentSection;
    for(let i=0;i<Sections.length;i++){
       if(this.scrollY>= Sections[i].offsetTop){
        currentSection=Sections[i].getAttribute("id");

       }
    }

    for(let i=0;i<Links.length;i++){
        if(Links[i].getAttribute("href")==`#${currentSection}`){
            Links[i].classList.add("active")

        }else{
             Links[i].classList.remove("active")

        }
    }

}



if(localStorage.getItem("mode")=="dark"){
    document.querySelector("html").classList.add("dark")
}else{
    document.querySelector("html").classList.remove("dark")
}

var toggleButton = document.getElementById("theme-toggle-button");
toggleButton.addEventListener("click",function(){
    document.querySelector("html").classList.toggle("dark");
    if(localStorage.getItem("mode")=="dark"){
        localStorage.setItem("mode","light");
    }else{
        localStorage.setItem("mode","dark");
    }

});


var settingToggle=document.getElementById("settings-toggle");
settingToggle.addEventListener("click",function(){
    document.getElementById("settings-sidebar").classList.toggle("translate-x-full");

    settingToggle.classList.toggle("setting-icon");

})


var citiesBtn=document.querySelectorAll(".check-btn button");
if(localStorage.getItem("font")){
    var Font=localStorage.getItem("font");

     document.body.classList.remove("font-cairo");
     document.body.classList.remove("font-tajawal");
     document.body.classList.remove("font-alexandria");


     if(Font =="alexandria"){
            document.body.classList.add("font-alexandria");
           
           
        }
        else if(Font =="cairo"){
            document.body.classList.add("font-cairo");
             
        
        }
        else if(Font =="tajawal"){
            document.body.classList.add("font-tajawal");
           

        }


    for(let i=0;i<citiesBtn.length;i++){
         if(citiesBtn[i].getAttribute("data-font")==Font){
            citiesBtn[i].classList.add("active");
         }else{
            citiesBtn[i].classList.remove("active");

         }

    }
        

}

for(let i=0;i<citiesBtn.length;i++){
    citiesBtn[i].addEventListener("click",function(e){
        for(let j=0;j<citiesBtn.length;j++){
            citiesBtn[j].classList.remove("active")

        }
        e.target.classList.add("active");
         localStorage.setItem("font",citiesBtn[i].getAttribute("data-font"));

            document.body.classList.remove("font-cairo");
     document.body.classList.remove("font-tajawal");
     document.body.classList.remove("font-alexandria");


        if(citiesBtn[i].getAttribute("data-font")=="alexandria"){
            document.body.classList.add("font-alexandria");
           
           
        }else if(citiesBtn[i].getAttribute("data-font")=="cairo"){
            document.body.classList.add("font-cairo");
             
        
        }else if(citiesBtn[i].getAttribute("data-font")=="tajawal"){
            document.body.classList.add("font-tajawal");
           

        }
    })
}



var tabBtns=document.querySelectorAll("#portfolio-filters button");
for(let i=0;i<tabBtns.length;i++){
    tabBtns[i].addEventListener("click", function(e){
        var Cardss=document.querySelectorAll(".portfolio-item");
        var categories=tabBtns[i].getAttribute("data-filter");
       for(let j=0;j<tabBtns.length;j++){
         tabBtns[j].classList.remove("active", "bg-linear-to-r" ,"from-primary", "to-secondary");
         }
       e.target.classList.add("active", "bg-linear-to-r" ,"from-primary", "to-secondary");



       for(let i=0;i<Cardss.length;i++){
    Cardss[i].style.transition="all 0.3s ease 0s";
    Cardss[i].style.opacity= "0";
     Cardss[i].style.transform="scale(0.8)";


     setTimeout(function(){
             Cardss[i].style.display="none"
     },400)
   

     setTimeout(function(){
        if(Cardss[i].getAttribute("data-category")==categories||categories=="all"){
             Cardss[i].style.display="block";
        setTimeout(function(){
             Cardss[i].style.transition="all 0.3s ease 0s";
    Cardss[i].style.opacity= "1";
     Cardss[i].style.transform="scale(1)";
        },100

        )
        }


          
     },400)
   
  

   
    
    
    
}

        


});




}


var widthCard=document.querySelector(".testimonial-card").offsetWidth;
var index=0;

document.getElementById("next-testimonial").addEventListener("click",function(){
    index++;
    if(index==4){
        index=0;
    }
    carousel();
   
})
function carousel(){
     document.getElementById("testimonials-carousel").style.transform=`translateX(${widthCard*index}px)`
}

document.getElementById("prev-testimonial").addEventListener("click",function(){
    index--;
    if(index<0){
        index=3;
    }
    carousel();
   
})

var indicators=document.querySelectorAll(".carousel-indicator");
for(let i=0;i<indicators.length;i++){
    indicators[i].addEventListener("click",function(){
        index=i;
         for (let j = 0; j < indicators.length; j++) {
      indicators[j].style.backgroundColor = "#94a3b8";
    }
    indicators[i].style.backgroundColor = "#6366f1";
       
          carousel();

    })
}