let btn=document.querySelector("#btwn");
let body=document.body;
if(localStorage.getItem("theme")==="dark"){
    body.classList.add("dark");
    btn.textContent="switch to light mode";
}

btn.addEventListener("click",()=>{
    body.classList.toggle("dark");
    if(body.classList.contains("dark")){
        btn.textContent="switch to light mode";
        localStorage.setItem("theme","dark");
    }else{
        btn.textContent="switch to dark mode";
        localStorage.setItem("theme","light");
    }
});
