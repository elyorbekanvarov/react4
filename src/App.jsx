import React, { Fragment, useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Main from "./components/Main";
import Footer from "./components/Footer";
function App() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    if (dark) document.body.classList.add("dark");
    else document.body.classList.remove("dark");
  }, [dark]);
  return (
    <Fragment>
      <Navbar dark={dark} setDark={setDark} />
      <Main dark={dark} />
      <Footer dark={dark} />
    </Fragment>
  );
}
export default App;
