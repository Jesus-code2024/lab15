import React, { useEffect, useState } from 'react';

interface Category {
  id: number;
  nombre: string;
}

interface Product {
  id: number;
  nombre: string;
  precio: number;
  descripcion: string;
  imageUrl?: string;
  categoryId?: number;
}

const ProductsPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`)
      .then(res => res.json())
      .then(data => setCategories(data.data || []));
  }, []);

  useEffect(() => {
    setLoading(true);
    let url = `${process.env.NEXT_PUBLIC_API_URL}/products`;
    if (selectedCategory) {
      url += `?categoryId=${selectedCategory}`;
    }
    fetch(url)
      .then(res => res.json())
      .then(data => setProducts(data.data || []))
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  return (
    <div>
      <h1>Productos</h1>
      <div>
        <label htmlFor="category">Filtrar por categoría:</label>
        <select
          id="category"
          value={selectedCategory ?? ''}
          onChange={e => setSelectedCategory(e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">Todas</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.nombre}</option>
          ))}
        </select>
      </div>
      {loading ? (
        <p>Cargando productos...</p>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          {products.map(product => (
            <div key={product.id} style={{ border: '1px solid #ccc', padding: '1rem', width: '250px' }}>
              {product.imageUrl && <img src={product.imageUrl} alt={product.nombre} style={{ width: '100%' }} />}
              <h2>{product.nombre}</h2>
              <p>{product.descripcion}</p>
              <p><b>Precio:</b> ${product.precio}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
