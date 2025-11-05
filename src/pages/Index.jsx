import { useRef } from "react";

const Home = () => {
  let heroimg = useRef();
  function chan() {
    heroimg.src = 'https://demofree.sirv.com/nope-not-here.jpg';
    heroimg.setAttribute("width","500px")
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '120px',
      }}
    >
      <h1 onClick={chan}>
        You are at <span >HOME</span>
      </h1>
      <img ref={(image)=>heroimg=image} src="/Nir.jpg" alt="" />
    </div>
  );
};

export default Home;
