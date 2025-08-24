var userName = document.getElementById ("user");    
var password = document.getElementById ("pass");
var uname = document.getElementById ("name");
var allUsers =[];


function singIn(){
   
    
   if(userName.value && password.value)
        { 
            var profile ={
                us:userName.value,
                pass:password.value,
                    }
                    location.href='../home.html';
        }
else{alert("Hello there ! pleas set your username and password")};
   
    };
function singUp(){
   
            if(userName.value && password.value && uname.value)
               
                {
                    var profile ={
                        na:uname.value,
                        us:userName.value,
                        pass:password.value,
                            }
                    location.href='../index.html'
                     allUsers.push(profile);
                }
        else{alert("Hello there ! pleas set your name and username and password")}

 };
 function goHome(){
           location.href='../index.html'
 };
 function welcome(){
 
    document.getElementById("cname").innerHTML =
    `<h1 class="pt-2 pb-5 title1 text-center position-relative">Hello ${allUsers.us}</h1>
     <div class="d-flex justify-content-center ff">
           <button
             onclick="goHome()"
             class="btn btn-danger w-25 rounded-5 fw-bold mb-3 "
           >
             Log Out
           </button>
   </div>`;
};
welcome();

