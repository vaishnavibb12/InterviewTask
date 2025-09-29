import "./App.css";
import Navbar from "./Component/Navbar";
import Hero from "./Component/Hero";
import About from "./Component/About";
import OurWork from "./Component/Ourwork";
import GetInvolved from "./Component/GetInvolved.JSX";
import DonationForm from "./Component/DonationForm";
import Footer from "./Component/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <OurWork />
      <GetInvolved />
      <DonationForm />
      <Footer />
    </>
  );
}

export default App;
