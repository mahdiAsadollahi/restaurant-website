import React from "react";
import FoodBox from "../../Components/FoodBox/FoodBox";
import Header from "../../Components/Header/Header";
import HelpWork from "../../Components/HelpWork/HelpWork";
import Banner from "../../Components/Banner/Banner";
import MobileAppSection from "../../Components/MobileAppSection/MobileAppSection";
import Footer from "../../Components/Footer/Footer";
import ContactBox from "../../Components/ContactBox/ContactBox";
import Cart from "../../Components/Cart/Cart";
import { ToastContainer } from "react-toastify";

export default function Home() {

  return (
    <div>
      <Cart />
      <Header />
      <HelpWork />
      <FoodBox />
      <Banner />
      <MobileAppSection />
      <ContactBox />
      <Footer />
      <ToastContainer/>
    </div>
  );
}
