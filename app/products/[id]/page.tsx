// app/products/[id]/page.tsx

import React from 'react';
import { useRouter } from 'next/router';

const ProductPage = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div>
      <h1>Product {id}</h1>
      <p>Product details go here.</p>
    </div>
  );
};

export default ProductPage;
