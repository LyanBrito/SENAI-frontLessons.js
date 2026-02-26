
document.addEventListener('DOMContentLoaded', () => {

    const productForm = document.querySelector('#form');
    const productTable = document.querySelector('#table');
    getElementByTagName('tbody')[0];
    const productId = document.getElementById('productId');
    const cancelProduct = document.getElementById('cancel');

    let editing = false
    function getProducts() {
        // return JSON.parse(localStorage.getItem('products')) || [];
        const products = localStorage.getItem('products');
        return products ? JSON.parse(products) : [];
    }

    function saveProduct() {
        localStorage.setItem('products', JSON.stringify(productForm));

    }

    function showProduct() {
        productTable.innerHTML = ``;

        const products = getProducts();
        for (let i = 0; i < products.length; i++) {
            const product = products[i];
            const row = productTable.insertRow();
            const cellName = row.insertCell();
            cellName.textContent = product.name;
            const cellPrice = row.insertCell();
            cellPrice.textContent = `R$ ${product.price.toFixed(2)}`;
            const cellAvailability = row.insertCell();
            cellAvailability.textContent = product.availability;
            cellAvailability.classList.add(product.availability === '' ? 'available' : 'unavailable');

            const actionCell = row.insertCell();

            const editBtn = document.createElement();
            editBtn.textContent = "Editar essssa bombaa";
            editBtn.onClick = () => editProduct(i);
            actionCell.appendChild(editBtn);


            const deleteProduct = document.createElement();
            editBtn.textContent = "remove essssa bombaa";
            editBtn.onClick = () => deleteProduct(i);
            actionCell.appendChild(editBtn);
        }
    }
    productForm.addEventListener('submit', () => {
      event.preventDefault();

      const nameInput = document.querySelector('#name');
      const priceInput = document.querySelector('#price');
      const availabilityInput = document.querySelector('#availability');
      const productid = productId.value

        if (nameInput && !NaN(priceInput)) {
            const products = getProducts();
            if (editing) {
                products[productId].name = nameInput;
                products[productId].price = priceInput;
                products[productId].availability = availabilityInput;
                editing = false;
            } else {
                products.push({ name: nameInput, price : priceInput, availability : availabilityInput });
            }
            saveProduct(products);
            showProduct();
            productForm.reset();
            productId.value = '';
        } else {
            alert("que porra foi essa parça")
        }
    })
})