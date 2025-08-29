import Greeting from './Greeting';
import OrderStatus from './OrderStatus';
import ShoppingList from './ShoppingList';

function App() {
  //const products = [
    /*если закомментировать массив и он будет пуст, появится сообщение "Список покупок пуст"*/
  //  { id: 1, name: "Orange", type: "fruit" },
  //  { id: 2, name: "Potato", type: "vegetable" },
  //  { id: 3, name: "Coca-Cola", type: "drink" },
  //  { id: 4, name: "Apple", type: "fruit" },
  //  { id: 5, name: "Tomato", type: "vegetable" },
  //  { id: 6, name: "Milk", type: "drink" },
  //  { id: 7, name: "Strawberry", type: "berry" },
  //  { id: 8, name: "Grape", type: "berry" },
  //  { id: 9, name: "Coffe", type: "drink" },
  //  { id: 10, name: "Eggplant", type: "vegetable" },
 // ];

 const orders = [
    { orderId: 123, status: 'в пути' },
    { orderId: 456, status: 'обработан' },
    { orderId: 789, status: 'доставлен' },
  ];
  return (
    <div className="App">
      <Greeting name="Alina" />
      <OrderStatus ordersData={orders} />
    </div>
  );
}

export default App;

/* <ShoppingList productsData={products} />*/