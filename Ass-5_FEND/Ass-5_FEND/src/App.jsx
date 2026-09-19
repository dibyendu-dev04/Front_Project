import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

function App() {

  return (
    <div className="app">

      <Header />

      <main>

        <ProductList />

        <Cart />

      </main>

      <footer>
        <p>
          © 2026 ShopEasy | Online Shopping Cart
        </p>
      </footer>

    </div>
  );
}

export default App;