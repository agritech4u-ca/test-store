async function loadProducts() {
  const res = await fetch('/api/products');
  const products = await res.json();

  const container = document.getElementById('products');

  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';

    div.innerHTML = `
      <h2>${p.name}</h2>
      <p>${p.description || ''}</p>
      <h3>$${p.price}</h3>
      <button onclick="buy('${p.priceId}')">Buy</button>
    `;

    container.appendChild(div);
  });
}

async function buy(priceId) {
  const res = await fetch('/api/checkout', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ priceId })
  });

  const data = await res.json();
  window.location = data.url;
}

loadProducts();