import LatestProducts from "../LatestProducts/LatestProducts";

const latestProductsPromise = fetch(
  "https://smart-deals-server-iota.vercel.app/latest-products"
).then((res) => res.json());

const Home = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold">
        This is <span className="text-primary">Home</span>
      </h2>
      <LatestProducts
        latestProductsPromise={latestProductsPromise}
      ></LatestProducts>
    </div>
  );
};

export default Home;
