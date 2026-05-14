import { useState, useEffect } from "react";
import { fetchProducts, addProduct } from "./lib/api";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (error) {
      console.error(error);
      showToast("Error loading products", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddProduct = async (formData) => {
    try {
      await addProduct(formData);
      showToast("Product Added Successfully");
      setIsModalOpen(false);
      loadProducts();
    } catch (error) {
      console.error(error);
      showToast("Error adding product", "error");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey && e.key === 'n') {
        setIsModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredProducts = products.filter(p => 
    (p.name && p.name.toLowerCase().includes(searchQuery.toLowerCase())) || 
    (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="flex h-screen w-full bg-main overflow-hidden font-sans">
      
      <aside className="w-64 bg-sidebar text-gray-300 hidden md:flex flex-col flex-shrink-0">
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-xl font-bold text-white tracking-wide">HARDWARE<span className="text-gray-500">POS</span></h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="block px-4 py-2 bg-gray-800 text-white rounded-sm font-medium">
            Inventory
          </a>
          <a href="#" className="block px-4 py-2 hover:bg-gray-800 hover:text-white rounded-sm transition-colors">
            Billing
          </a>
          <a href="#" className="block px-4 py-2 hover:bg-gray-800 hover:text-white rounded-sm transition-colors">
            Suppliers
          </a>
          <a href="#" className="block px-4 py-2 hover:bg-gray-800 hover:text-white rounded-sm transition-colors">
            Reports
          </a>
        </nav>
        <div className="p-4 border-t border-gray-800 text-sm">
          <p>User: Admin</p>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center flex-shrink-0">
          <h2 className="text-xl font-semibold text-gray-800">Inventory Management</h2>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-sm text-sm font-medium transition-colors"
            title="Alt + N"
          >
            + Add Product
          </button>
        </header>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search by SKU or Product Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full max-w-md border border-gray-300 p-2 rounded-sm text-sm focus:outline-none focus:border-gray-500 shadow-sm"
              />
            </div>

            <ProductList products={filteredProducts} loading={loading} />
          </div>
        </div>
      </main>

      {isModalOpen && (
        <ProductForm 
          onSubmit={handleAddProduct} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}

      {toast && (
        <div className={`fixed bottom-4 right-4 px-4 py-3 rounded-sm shadow-lg text-sm font-medium z-50 ${
          toast.type === 'error' ? 'bg-red-600 text-white' : 'bg-gray-800 text-white'
        }`}>
          {toast.message}
        </div>
      )}

    </div>
  );
}

export default App;