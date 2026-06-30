"use client";
import { useEffect, useState } from "react";

export default function ProductListPage() {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const getProductList = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        // console.log(data);
        setProduct(data.products);
      } catch (error) {
        console.log("The error is", error.massage);
      }
    };
    getProductList();
  }, []);

  return (
    <div>
      <h1>Product List</h1>

      <div>
        <table border="1">
          <thead>
            <tr>
              <th>Product ID </th>
              <th>Product Title</th>

              <th>Product Price</th>
            </tr>
          </thead>
          <tbody>
            {product.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>{item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
