import React, { useEffect, useState } from "react";
import PortfolioCart from "./PortfolioCart";

const Portfolio = () => {
    const [products,setProducts]=useState([])

  useEffect(() => {
    fetch('http://localhost:5000/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, [products]);
  return (
    <div id="portfolio" className="scroll-m-[62px]">
      <div className="min-h-screen bg-stone-900 flex flex-col items-center px-4 py-8">
        {/* <h1 className="text-3xl font-bold text-white mt-[12px] mb-[25px]">{products.length} Websites
        </h1> */}
        <h1 className="text-3xl font-bold text-white mt-[12px] mb-[25px]">Websites
        </h1>
        <p className="text-gray-200 text-center max-w-2xl mb-[40px] text-sm">
        Wecreate is an award-winning, all-round digital agency with offices in Amsterdam, Hong Kong, Singapore, Bali and Philippines. At Wecreate Digital Agency Hong Kong, our commitment is to empower you.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-5xl mb-8">
        {products.map(product => (
            <PortfolioCart key={product._id} product={product} />
          ))}
          </div>
      </div>
    </div>
  );
};

export default Portfolio;