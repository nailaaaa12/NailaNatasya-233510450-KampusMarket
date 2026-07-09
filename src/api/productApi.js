const BASE_URL = 'https://dummyjson.com';

export async function fetchProducts() {
  const response = await fetch(`${BASE_URL}/products?limit=100`);
  if (!response.ok) throw new Error('Gagal mengambil data produk');
  const data = await response.json();
  return data.products;
}

export async function fetchCategories() {
  const response = await fetch(`${BASE_URL}/products/categories`);
  if (!response.ok) throw new Error('Gagal mengambil kategori');
  return response.json();
}

export async function loginUser(username, password) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
  if (!response.ok) throw new Error('Username atau password salah');
  return response.json();
}
