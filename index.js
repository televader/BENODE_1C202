const BASE_URL = 'https://fakestoreapi.com';

const [, , method, endpoint, ...params] = process.argv;

async function main() {
  try {

    // GET todos los productos
    if (method === 'GET' && endpoint === 'products') {

      const response = await fetch(`${BASE_URL}/products`);
      const data = await response.json();

      console.log(data);
      return;
    }

    // GET producto por ID
    if (method === 'GET' && endpoint.startsWith('products/')) {

      const productId = endpoint.split('/')[1];

      const response = await fetch(`${BASE_URL}/products/${productId}`);
      const data = await response.json();

      console.log(data);
      return;
    }

    // crear producto
    if (method === 'POST' && endpoint === 'products') {

      const [title, price, category] = params;

      const newProduct = {
        title,
        price: Number(price),
        category
      };

      const response = await fetch(`${BASE_URL}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newProduct)
      });

      const data = await response.json();

      console.log('Producto creado:');
      console.log(data);

      return;
    }

    // borrar producto
    if (method === 'DELETE' && endpoint.startsWith('products/')) {

      const productId = endpoint.split('/')[1];

      const response = await fetch(`${BASE_URL}/products/${productId}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      console.log('Producto eliminado:');
      console.log(data);

      return;
    }

    // manejo de errores

    console.log('Comando no válido');

  } catch (error) {
    console.error('Error:', error.message);
  }
}
main();