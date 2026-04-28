
let container = document.getElementById("details");

let id = Number(localStorage.getItem("selectedproduct"));

fetch("https://dummyjson.com/products")
.then(res => res.json())
.then(data => {

    let allproducts = data.products;

    let product = allproducts.find(p => p.id === id);

    container.innerHTML = `
        <h2>${product.title}</h2>
        <img src="${product.thumbnail}" width="100px">
           <p>${product.price}$</p>
        <p> rating: ${product.rating}</p>
         <p>category : ${product.category}</p>
          <p>description : ${product.description}</p>



    `;
});

