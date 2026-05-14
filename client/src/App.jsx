import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  // FORM STATE
  // --------------------------------------------------

  const [formData, setFormData] = useState({
    sku: "",
    name: "",
    category: "",
    purchasePrice: "",
    sellingPrice: "",
    stockQty: "",
  });


  // PRODUCTS STATE
  // --------------------------------------------------

  const [products, setProducts] = useState([]);


  // HANDLE INPUT CHANGES
  // --------------------------------------------------

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };


  // FETCH PRODUCTS
  // --------------------------------------------------

  const fetchProducts = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/products"
      );

      setProducts(response.data);

    } catch (error) {

      console.error(error);

    }

  };


  // LOAD PRODUCTS WHEN PAGE LOADS
  // --------------------------------------------------

  useEffect(() => {

    fetchProducts();

  }, []);


  // HANDLE FORM SUBMIT
  // --------------------------------------------------

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/products",
        formData
      );

      alert("Product Added!");

      // refresh products list
      fetchProducts();

    } catch (error) {

      console.error(error);

      alert("Error adding product");

    }

  };


  // UI
  // --------------------------------------------------

  return (

    <div style={{ padding: "20px" }}>

      <h1>Hardware Store Inventory</h1>


      {/* PRODUCT FORM */}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="sku"
          placeholder="SKU"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="category"
          placeholder="Category"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="purchasePrice"
          placeholder="Purchase Price"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="sellingPrice"
          placeholder="Selling Price"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="number"
          name="stockQty"
          placeholder="Stock Quantity"
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">

          Add Product

        </button>

      </form>


      <hr />


      {/* PRODUCTS LIST */}

      <h2>Products</h2>

      {

        products.map((product) => (

          <div key={product.id}>

            <h3>{product.name}</h3>

            <p>SKU: {product.sku}</p>

            <p>Category: {product.category}</p>

            <p>Stock: {product.stockQty}</p>

            <p>Price: ₹{product.sellingPrice}</p>

            <hr />

          </div>

        ))

      }

    </div>

  );

}

export default App;