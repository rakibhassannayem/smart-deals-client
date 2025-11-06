import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

const CreateProduct = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const image = e.target.image.value;
    const price_min = e.target.price_min.value;
    const price_max = e.target.price_max.value;
    const newProduct = {
      title,
      image,
      price_min,
      price_max,
      email: user.email,
      saller_name: user.displayName,
    };

    axiosSecure.post("/products", newProduct).then((data) => {
      if (data.data.insertedId) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Product Added Successfully.",
          showConfirmButton: false,
          timer: 1000,
        });
      }
    });

    
  };

  return (
    <div className="w-1/2 mx-auto mt-3">
      <form onSubmit={handleCreateProduct}>
        <fieldset className="fieldset">
          <label className="label font-bold">Product Title</label>
          <input
            type="text"
            name="title"
            className="input w-full"
            placeholder="Enter title of the product"
          />

          <label className="label font-bold">Image URL</label>
          <input
            type="text"
            name="image"
            className="input w-full"
            placeholder="Enter photo URL"
          />

          <label className="label font-bold">Min Price</label>
          <input
            type="text"
            name="price_min"
            className="input w-full"
            placeholder="Enter minimum price"
          />

          <label className="label font-bold">Max Price</label>
          <input
            type="text"
            name="price_max"
            className="input w-full"
            placeholder="Enter maximum price"
          />

          <button className="btn btn-primary">Add a product</button>
        </fieldset>
      </form>
    </div>
  );
};

export default CreateProduct;
