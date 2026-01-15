let box = document.querySelector(".main")
let footer = document.querySelector(`.footers`)
let input = document.querySelector("input")
let btn = document.querySelector(".searchbtn")

function renderMeals(data) {

     if (!data){
      MediaDeviceInfo.innerHTML =     `<p>Natija topilmadi  </p>`
     }
  data.meals.map((meal, id) => {
    box.innerHTML +=
      `
         <div class="col s12">
            <div class="card">
             <div class="card">
               <div class="card-image">
                   <img src="${meal.strMealThumb}"/>
                   <span class="card-title">${meal.strMeal.slice(0, 20)}</span>
                 </div>
                <div class="card-content">
                  <p>${meal.strInstructions.slice(0, 100)}...</p>
                </div>
                <div class="card-action">
                 <a href=" ${meal.strYoutube}" target = "_blank" >Watch Reciept</a>
                 </div>
               </div>
             </div>
          </div>
        `
  })

}
function getData(data) {
  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${data}`)
    .then(res => res.json())
    .then(data => renderMeals(data))
    .catch(err => console.log(err))

}
getData('d')

function getYear() {
  let date = new Date().getFullYear()
  console.log(date);
  footer.textContent = `${date} Copyright Text`
}


window.addEventListener(`DOMContentLoaded`, () => {
  getData("a")
})



function getYear() {
  let data = new Date().getFullYear()
  footers.textContent = `$`

}
getYear()


input.addEventListener("input", () => {
    let value = input.value.trim()
    if( value === ` `) return
    getData(value)
})

