import React from "react";
import Banner from "../components/banner";
import CharactersPage from "../components/characterpage";
import Navbar from "../components/navbar";

function page() {
  return (
    <div>
      <Navbar />
      <Banner />
      <CharactersPage />
    </div>
  );
}

export default page;
