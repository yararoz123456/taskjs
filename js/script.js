var AddTask=document.getElementById('AddTask')
var divadd=document.querySelector('.divadd')
var sectiondiv=document.querySelector('.sectiondiv')

var z=0;
AddTask.addEventListener('click',(e)=>{
    e.preventDefault()
        divadd.style.display="none"
        var div=document.createElement('div')
            z++
        div.innerHTML=`<div class="shadow p-3 bg-dark rounded text-center" id="sec${z}">
             <textarea id="text${z}"cols="40" rows="10" class="textarea p-2 d-block" placeholder=" add a task"></textarea>
             <div class="d-flex justify-content-between">
           
             <select id="select${z}"class="bg-secondary text-light text-center mt-3">
                 <option class="option" value="easy" >Easy</option>
                 <option class="option" value="normal" >Normal</option>
                 <option class="option" value="hard" >Hard</option>
             </select>
               <button class="btn btn-danger mt-3" onClick="addtask(z,text${z},select${z},sec${z})">Add to Task</button>
             </div>
        </div>`
        sectiondiv.appendChild(div)
})
let arr=[]
function addtask(z,textvalue,selectvalue,secdiv){
    secdiv.style.display="none"
    divadd.style.display="block"
  var selectvalue=selectvalue.value;
    var textvalue=textvalue.value;
    console.log(z,selectvalue,textvalue)
 localStorage.setItem(`textvalue${z}`,textvalue)
 localStorage.setItem(`selectvalue${z}`,selectvalue)
 localStorage.setItem("z",z)
 arr=[...arr,z]
 localStorage.setItem("arr",arr)
}

var AddTask=document.getElementById("AddTask")
console.log(AddTask)
AddTask.onclick=()=>{
    console.log(2)
}