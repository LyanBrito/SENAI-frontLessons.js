const loadingContent = document.getElementById('loading');
const productContent = document.getElementById('product');
const error = document.getElementById('error');

fetch("https://fakestoreapi.com/products/1")
.then(response => {
  if (!response.ok) {
      throw new Error("Erro ai" + response.status);
  }
  return response.json();
})
.then(data => {
    loadingContent.style.display = 'none';
    productContent.innerHTML = `
        <h2>${data.title}</h2>
        <p>${data.description}</p>
    `;
})
.catch(error => {
    loadingContent.style.display = 'none';
    console.error("erro ai" + error);
})