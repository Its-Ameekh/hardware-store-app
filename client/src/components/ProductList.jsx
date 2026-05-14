export default function ProductList({ products, loading }) {
  if (loading) {
    return (
      <div className="w-full p-8 text-center text-gray-500">
        Loading inventory data...
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="w-full p-8 text-center text-gray-500 bg-white border border-gray-200 rounded-sm">
        No products found.
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-sm overflow-x-auto shadow-sm">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="bg-gray-100 border-b border-gray-200 text-gray-700">
            <th className="px-4 py-3 font-medium">SKU</th>
            <th className="px-4 py-3 font-medium">Product Name</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium text-right">Price (₹)</th>
            <th className="px-4 py-3 font-medium text-right">Stock</th>
            <th className="px-4 py-3 font-medium text-center">Status</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => {
            const stock = parseInt(product.stockQty, 10);
            let statusColor = "bg-[#E6F4EA] text-[#137333] border-[#CEEAD6]";
            let statusText = "In Stock";
            
            if (stock === 0) {
              statusColor = "bg-[#FCE8E6] text-[#C5221F] border-[#FAD2CF]";
              statusText = "Out of Stock";
            } else if (stock < 10) {
              statusColor = "bg-[#FEF7E0] text-[#B06000] border-[#FCE8B2]";
              statusText = "Low Stock";
            }

            return (
              <tr 
                key={product.id || index} 
                className={`border-b border-gray-100 hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-[#FAFAFA]'}`}
              >
                <td className="px-4 py-3 font-mono text-gray-600">{product.sku}</td>
                <td className="px-4 py-3 font-medium text-gray-900">{product.name}</td>
                <td className="px-4 py-3 text-gray-600">{product.category}</td>
                <td className="px-4 py-3 text-right tabular-nums">{product.sellingPrice}</td>
                <td className="px-4 py-3 text-right tabular-nums">{product.stockQty}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`px-2 py-1 text-xs font-medium border rounded-sm ${statusColor}`}>
                    {statusText}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
