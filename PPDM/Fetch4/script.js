document.addEventListener('DOMContentLoaded', () => {

    const productForm = document.getElementById('form');
    const productTable = document.getElementById('table').getElementsByTagName('tbody')[0];
    const productId = document.getElementById('productId');
    const cancelProduct = document.getElementById('cancel');
    // document.getElementsByTagName('tbody')[0];

    let editing = false

    function getProducts() {
        return JSON.parse(localStorage.getItem('products')) || [];
        // const products = localStorage.getItem('products');
        // return products ? JSON.parse(products) : [];
    }

    function saveProduct(products) {
        localStorage.setItem('products', JSON.stringify(products));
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
            cellPrice.textContent = 'R$' + product.price.toFixed(2)
            const cellAvailability = row.insertCell();
            cellAvailability.textContent = product.availability;
            cellAvailability.classList.add(product.availability === 'Available' ? 'available' : 'unavailable');

            const actionCell = row.insertCell();

            const editBtn = document.createElement('button');
            editBtn.textContent = "Editar essssa bombaa";
            editBtn.onclick = () => editProduct(i);
            actionCell.appendChild(editBtn);


            const dltProduct = document.createElement('button');
            dltProduct.textContent = "remove essssa bombaa";
            dltProduct.onclick = () => deleteProduct(i);
            actionCell.appendChild(dltProduct);
        }

    }
    productForm.addEventListener('submit', (ev) => {
        event.preventDefault();

        const nameInput = document.querySelector('#name').value;
        const priceInput = document.querySelector('#price').value;
        const availabilityInput = document.querySelector('#availability').value;
        const productIdd = productId.value

        if (nameInput && !isNaN(priceInput)) {
            const products = getProducts();
            if (editing) {
                products[productIdd].name = nameInput;
                products[productIdd].price = priceInput;
                products[productIdd].availability = availabilityInput;
                editing = false;
            } else {
                products.push({name: nameInput, price: priceInput, availability: availabilityInput});
            }
            saveProduct(products);
            showProduct();
            productForm.reset();
            productId.value = '';
        } else {
            alert("lol")
        }
    })

    function editProduct(index) {
        editing = true;
        const products = getProducts();
        const product = produtos[index];

        document.getElementById('nome').value = product.name;
        document.getElementById('preco').value = product.price;
        document.getElementById('disponibilidade').value = product.availability;
        productId.value = index;

        cancelProduct.style.display = 'inline-block';
    }

    function deleteProduct(i) {
        if (confirm('Sure?')) {
            const [products] = getProducts();
            products.splice(i, 1);
            saveProduct(products);
            showProduct();
        }
    }
    cancelProduct.addEventListener('click', () => {
        editing = false;
        productForm.reset();
        productId.value = '';
        cancelProduct.style.display = 'nome';
    });

    cancelProduct.style.display = 'none';

    showProduct()

})