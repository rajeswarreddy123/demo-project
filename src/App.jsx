
import './App.css'
import image from "./Images/bg-image1.jpeg";
import Footer from "./Footer";

function App() {

  return (
    <>
  <div style={{ backgroundImage:`url(${image})`, width:"100%", height:"100vh"}} class="bg-image">
    <div class="topnav">
  <a class="active" href="#home">Home</a>
  <a href="#about">About</a>
  <a href="#contact">Contact</a>
    </div>
<div class="searchbar">
  <form>
  <input type="text" placeholder="Search.." className='input' />
  </form>
</div>
  </div>
  <Footer />
    </>
  )
}

export default App
