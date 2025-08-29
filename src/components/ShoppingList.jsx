import Product from "./Product"


function ShoppingList({productsData}) {
  if (productsData.length === 0) {
    return  <p>Список покупок пуст</p>;
    }
  return (
     <div className="ShoppingList">
      {productsData.map((productData) => (
        <Product
          key={productData.id}
          name={productData.name}
          type={productData.type}
        />
      ))}
    </div>
  )
}

export default ShoppingList