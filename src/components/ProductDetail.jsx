// Add this utility function at the top of the component:
const getSavingsAmount = (product) => {
  if (!product) return 0;
  // Use saveAmount if available, fall back to save for backward compatibility
  return product.saveAmount || product.save || 0;
}

// Then in the JSX where it displays savings, use:
// {getSavingsAmount(product) > 0 && (
//   <div className="text-red-500 font-medium">
//     Save Rs.{getSavingsAmount(product).toFixed(2)}
//   </div>
// )} 