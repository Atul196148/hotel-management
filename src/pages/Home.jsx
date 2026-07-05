import { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Hotels from "./Hotels";

function Home() {

  const [location, setLocation] = useState("");

  return (
    <>
      <Navbar />

      <Hero
        location={location}
        setLocation={setLocation}
      />

      <Hotels
        location={location}
      />
    </>
  );
}

export default Home;