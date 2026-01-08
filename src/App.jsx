import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Navbar";
import Home from "./Home";

function App() {
  return (
    <>
      <Navbar />
      <div className="container-fluid">
        <Home />
      </div>
    </>
  );
}

export default App;
