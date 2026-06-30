async function getProductListSsr() {
  let res = await fetch("https://dummyjson.com/products");
  let data = await res.json();
  return data.products;
}
export default async function productListSsr() {
  let productList = await getProductListSsr();
  // console.log(productList);
  return (
    <div>
      <table border="1">
        <thead>
          <tr>
            <th>Product Id</th>
            <th>Product Name</th>
            <th>Product Price</th>
          </tr>
        </thead>
        <tbody>
          {productList.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
