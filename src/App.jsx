import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from "./Pages/Home";
import ProductPage from "./Pages/ProductPage";
import Navbar from "./Components/Navbar";
export default function App(){
  return(
    <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/products" element={<ProductPage />}></Route>
        </Routes>
    </BrowserRouter>
  )
}