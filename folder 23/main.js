let container =document.getElementById("products")
let input =document.getElementById("search")
let allproducts=[];
let cart =JSON.parse(localStorage.getItem("cart"))||[];
if (!Array.isArray(cart)){
    cart=[]
}


fetch("https://dummyjson.com/products")

.then(function(response){
    return response.json()
})
.then(function(data){
    allproducts =data.products
    displayproducts(allproducts)

})
    function displayproducts(products){
  container.innerHTML="";
  
  
    products.forEach(function(product){
        container.innerHTML+=`
        <div>
        <h2>${product.title}</h2>
        <p>${product.price}$</p>
      <img src="${product.thumbnail}" onclick="showdetails(${product.id})" width="100px">
         <button onclick="addtocart(${product.id})">Add to cart</button>
    </div> 
        `
    })

    }
    

function addtocart(id){
    let product =allproducts.find(function(p){
     return p.id===id;
    })
 
        if (!product){
            alert("product not loaded yet");
            return;
            
        } 
        
    cart.push(product)
    localStorage.setItem("cart",JSON.stringify(cart))
    alert("add to cart")
    }
function showcart(){
    container.innerHTML=""; 
    if(cart.length===0){
        container.innerHTML="<h2>cart is empty</h2>"
        return;
        
   
    }
    let total =0;
    cart.forEach(function(product,index){
        if (!product) return;
    total+= product .price
    container.innerHTML+= `
     <h2>${product.title}</h2>
        <p>${product.price}$</p>
        <img src="${product.thumbnail}" width="100px">
           <button onclick="removecart(${index})" id="btn">remove product</button>
    
    `   
        
    })
    container.innerHTML+=`
      <h2>total:${total}$</h2>
    <button onclick="displayproducts(allproducts)" id="btn">back to shop</button>
    
    `
}
 function removecart(index){
    cart.splice(index,1)
    localStorage.setItem("cart",JSON.stringify(cart))
    showcart()
 }
function showdetails(id){
    localStorage.setItem("selectedproduct",id)
    window.location.href="details.html"
}















    input.addEventListener("input",function(){
        let value =input.value .toLowerCase()
        let filters =allproducts.filter(function(product){
            return product.title.toLowerCase().includes(value)
        })
        displayproducts(filters)
    })
  

