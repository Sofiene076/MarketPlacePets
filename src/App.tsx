import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./pages/public/Home";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div className="min-h-screen  bg-white">
        <Navbar />
        <Home />
        <Footer />
      </div>
    </>
  );
}

export default App;
