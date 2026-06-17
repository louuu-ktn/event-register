// ============================
// Search ฝ่าย
// ============================

new TomSelect("#department", {

    create:false,

    placeholder:"ค้นหาฝ่าย..."

});




// ============================
// Popup Register
// ============================


const modal = document.getElementById("registerModal");


const openBtn = document.getElementById("openRegister");


const closeBtn = document.getElementById("closeModal");



openBtn.onclick = function(){

    modal.style.display = "flex";

}



closeBtn.onclick = function(){

    modal.style.display = "none";

}



window.onclick = function(e){

    if(e.target == modal){

        modal.style.display = "none";

    }

}





// ============================
// Google Sheet URL
// ============================


const scriptURL = 
"https://script.google.com/macros/s/AKfycbzK48FX3znJ3SAtQKbRdx21KQORhYH8k4LNuZORNRPY5SkJqvmKQ6q1kqt5mPmxWDfn5w/exec";





// ============================
// Submit Register
// ============================


document
.getElementById("registerForm")
.addEventListener("submit", async function(e){


    e.preventDefault();



    const data = {


        // ชื่อกิจกรรม
        activity:
        "🎮 Game Night",



        fullname:
        document
        .getElementById("fullname")
        .value,



        nickname:
        document
        .getElementById("nickname")
        .value,



        department:
        document
        .getElementById("department")
        .value,



        phone:
        document
        .getElementById("phone")
        .value


    };





    try {



        await fetch(
            scriptURL,
            {

                method:"POST",

                mode:"no-cors",

                headers:{

                    "Content-Type":
                    "application/json"

                },


                body:
                JSON.stringify(data)

            }
        );





        alert(
            "ลงทะเบียนสำเร็จ 🎉"
        );




        this.reset();



        modal.style.display="none";



    }



    catch(error){


        alert(
            "เกิดข้อผิดพลาด กรุณาลองใหม่"
        );


        console.log(error);


    }



});