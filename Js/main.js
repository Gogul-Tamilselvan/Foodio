

const card_Price = document.getElementById("card-price");
const container = document.getElementById("grid");
const cardsdiv = document.getElementById("cards");
const trendingfood = document.getElementById("trendingfood");
const searchbtn = document.getElementById("searchbtn");
const categoryURL = "https://www.themealdb.com/api/json/v1/1/categories.php";
const randomURL = "https://www.themealdb.com/api/json/v1/1/random.php";
const loader = document.getElementById('preloader');


// preloader setting
window.addEventListener('DOMContentLoaded',function(){
  loader.style.display='none';
})


// search filter
const searchresults = document.getElementById('searchresults');
searchbtn.addEventListener("click", search);
let obj =[];
async function search() {
  try {

    const searchinput = document.getElementById("search-input");
    const fetchurl = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${searchinput.value}`;
    const fetching = await fetch(fetchurl);
    const response = await fetching.json();
    const result = await response.meals;
    obj.length=0;
    obj.push(result);
    searchresults.innerHTML = '';
    // Process new data
    try{obj.forEach((res) => {
      res.forEach((meal) => {
        const condiv = document.createElement('div');
        condiv.setAttribute('id','cards');
        const imgdiv = document.createElement("img");
        imgdiv.setAttribute('id','card-img');
        const textdiv = document.createElement("div");
        textdiv.setAttribute('id','text')
        const h6div = document.createElement("h6");
        h6div.setAttribute('id','card-title');
        h6div.style.textAlign='center';
        h6div.innerText = meal.strMeal.slice(0,10);
        imgdiv.src = meal.strMealThumb;
        textdiv.append(h6div)
        condiv.append(imgdiv,textdiv);
        searchresults.appendChild(condiv);
        
      });
    });}
    catch(err){console.log(err);}
       
  } catch (err) {
    console.log(err);
  }
}

// Categories fetching
async function fetchCategories()
{
   try{

    const fetching =await fetch(categoryURL);
    const response = await fetching.json();
    const result = response.categories;

    result.slice(0,12).map((res) => {
        const imgdiv = document.createElement("img");
        imgdiv.setAttribute('id','card-img');
        const condiv = document.createElement('div');
        condiv.setAttribute('id','cards');
        const textdiv = document.createElement("div");
        textdiv.setAttribute('id','text')
        const h6div = document.createElement("h6");
        h6div.setAttribute('id','card-title');
        h6div.style.textAlign='center';
        // const pdiv = document.createElement("p");
        // pdiv.setAttribute('class','text-center fw-bold');
        h6div.innerText = res.strCategory;
        const image = res.strCategory.toLowerCase();
        imgdiv.src = `https://www.themealdb.com/images/category/${image}.png`
        textdiv.append(h6div)
        condiv.append(imgdiv,textdiv);
        container.appendChild(condiv);
        console.table(image);
    })   }
    catch(err){
        console.log(err);
    }
}
fetchCategories();

// Random food fetching

async function trendingfoods()
{
    const obj =[];
   try{

  for(let i=0; i<18;i++){
        const fetching =await fetch(randomURL);
        const response = await fetching.json();
        const result = response.meals;
        obj.push(result);
    }
         obj.map((res)=>{
            res.map((response)=>{
                 const condiv = document.createElement('div');
                condiv.setAttribute('id','cards');
                const imgdiv = document.createElement("img");
                imgdiv.setAttribute('id','card-img');
                const textdiv = document.createElement("div");
                textdiv.setAttribute('id','text')
                const h6div = document.createElement("h6");
                h6div.setAttribute('id','card-title');
                h6div.style.textAlign='center';
                const btn = document.createElement('button');
                btn.innerText='Add to Cart';
                // btn.onclick =()=>{
                //   window.location.href='../Templates/main.html';
                // }
                h6div.innerText = response.strMeal.slice(0,10);
                imgdiv.src = response.strMealThumb;
                textdiv.append(h6div,btn)
                condiv.append(imgdiv,textdiv);
                trendingfood.appendChild(condiv);
            }
            )

        })
    }
    catch(err){
        console.log(err);
    }
}
// fetchCategories();
trendingfoods();
