var sectionview=document.querySelector('.sectionview')
var z=localStorage.getItem("z")
console.log(z)
 for(var i=1;i<=z;i++){
        localStorage.setItem(`i${i}`,i)
    var div=document.createElement("div")
    div.innerHTML+=`<div class="shadow p-3 bg-dark rounded text-center mt-4" id=div${i}>
            <h4 class="text-center bg-dark text-danger">The level is :${localStorage.getItem(`selectvalue${i}`).toUpperCase()}</h4>
             <textarea id="text${i}" cols="40" rows="10" class="textarea p-2 d-block w-100" placeholder=" add a task">${localStorage.getItem(`textvalue${i}`)}</textarea>
             <div class="d-flex justify-content-between">
                <button class="btn btn-danger mt-3" onClick="Save(${localStorage.getItem(`i${i}`)},text${i})">Save</button>
                <button class="btn btn-danger mt-3" onClick="Delete(${localStorage.getItem(`i${i}`)},div${i})">Delete</button>
             </div>
        </div>`
        sectionview.appendChild(div)
 }


 function Save(i,text){
    localStorage.setItem(`textvalue${i}`,text.value)
 }
 function Delete(i,div){
  div.style.display="none"
  localStorage.removeItem(`selectvalue${i}`)
  localStorage.removeItem(`textvalue${i}`)
 }