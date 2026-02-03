import React from 'react';

const PortfolioCart = ({ product }) => {
    return (
      //   <div className="bg-gray-700 rounded overflow-hidden flex flex-col shadow hover:scale-105 duration-500">
      //   <img
      //     src={product?.image}
      //     className="h-48 w-full object-cover"
      //     alt="Website Design"
      //   />
      //   <div className="bg-white text-center py-3 text-gray-800 font-medium text-base">
      //   <h1> {product?.productName}</h1>
      //   <h1>Quantity: {product?.quantity}</h1>
      //   <h1>Price: {product?.price}</h1>
      //   <h1>{product?.description}</h1>
      //   </div>
      // </div>


      <div className="bg-white rounded-lg overflow-hidden flex flex-col shadow-lg hover:scale-105 duration-300 transition-transform hover:shadow-xl">
      <img
          src={product?.image}
          className="h-48 w-full object-cover"
          alt={product?.productName || "Product image"}
      />
      <div className="bg-white p-4 flex flex-col gap-2">
          <h1 className="text-lg font-bold text-gray-900 truncate">{product?.productName}</h1>
          <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600">Quantity:</span>
              <span className="text-sm font-semibold text-gray-800">{product?.quantity}</span>
          </div>
          <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600">Price:</span>
              <span className="text-lg font-bold text-indigo-600">${product?.price}</span>
          </div>
          <p className="text-sm text-gray-700 text-justify mt-2">{product?.description}</p>
      </div>
  </div>



    );
};

export default PortfolioCart;



