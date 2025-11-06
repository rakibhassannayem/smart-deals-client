import { use } from "react";
import Product from "../Product/Product";

const LatestProducts = ({ latestProductsPromise }) => {
  const latestProducts = use(latestProductsPromise);
  
  return (
    <div>
      <h2
        className="text-2xl font-bold
       text-center"
      >
        Latest <span className="text-primary">Products</span>
      </h2>
      <div className="grid grid-cols-3 gap-4">
        {latestProducts.map((product) => (
          <Product key={product._id} product={product}></Product>
        ))}
      </div>
    </div>
  );
};

export default LatestProducts;
