import { Header } from "./components/cart/header/header";
import { CartItem } from "./components/CartMain/CartItem";
import './App.css'
import { Footer } from "./components/cart/footer/footer";
import { Banners } from "./components/Banners/Banner";
export function App() { 
  return (
    <>
      <Header />
      <CartItem />
      <Banners/>
      <Footer/>
    </>
  )
}