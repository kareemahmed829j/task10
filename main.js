// اعمل صفحة فيها div رئيسي اسمه "cards"،
//  والكود بالـ JavaScript فقط هو اللي

let repetitions = 3;


let myDiv = document.createElement('div');
let arr = Array(repetitions).fill(myDiv);


// setAttribute


















for (let i = 0; i < repetitions; i++) {
    let myDiv = document.createElement('div'); // div جديد لكل iteration
    // باقي الكود جوه اللوب

myDiv.setAttribute('class', 'cards');


{/* <h2> لاسم الشخص */}
let myH2 = document.createElement('h2');
myDiv .appendChild(myH2);

let name = document.createTextNode('karem ahmed');
myH2.appendChild(name);


myH2.setAttribute('class', 'name');













{/* <p> للوصف */}
let myP = document.createElement('p');
myDiv .appendChild(myP);
    // console.log(myP);
let description = document.createTextNode('this is my first description');
myP.appendChild(description);

myP.setAttribute('class', 'description');








{/* <img> للصورة */}

let myImg = document.createElement('img');
myDiv .appendChild(myImg);
    // console.log(myImg);
myImg.src= "images.jpeg";
myImg.setAttribute('class', 'image');

    console.log(myDiv)
    











    // ستخدموا querySelectorAll(".card") في الآخر لتغيير اللون أو الحجم أو أي ستايل بسيط.
let all = document.querySelectorAll('.cards');



    document.body.appendChild(myDiv);
}
