import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router';

const EditProduct = () => {
  const {id}=useParams()
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const [product, setProduct] = useState({});
  const navigator=useNavigate()

  useEffect(() => {
    fetch(`http://localhost:5000/product/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);
  
  const onSubmit = (data) => {
    const updateProduct = {
      productName: data.productName || product.productName,
      quantity: data.quantity || product.quantity,
      price: data.price || product.price,
      image: data.image || product.image,
      description: data.description || product.description,
    }

    fetch(`http://localhost:5000/product/${id}`, {
      method: 'PUT',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify(updateProduct),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          navigator('/dashboard/showProduct')
          alert('Product updated successfully');
          reset();
        }
      });
  }
  return (
    <div className="bg-slate-200">
      <div className="container mx-auto px-4">
        <form
          className="flex justify-center gap-8 pb-20"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="mt-5 pr-10 bg-transparent p-8 rounded-xl shadow-2xl w-full  max-w-md">
            <h1 className="text-center text-black text-3xl font-semibold mb-3">Edit product  {product.productName}</h1>
            {/* product name */}
            <div className="mb-4">
              <label
                className="block text-black text-sm font-bold mb-2"
                htmlFor="productName"
              >
                <span className="label-text">Product Name</span>
              </label>
              <input
                type="text"
                placeholder="Product Name"
                className="shadow border rounded w-full py-2 px-3 bg-transparent ring-1 ring-stone-400 text-black focus:outline-none focus:shadow-outline"
                {...register('productName')}
              />

             
            </div>
            {/* quantity */}
            <div className="mb-4">
              <label
                className="block text-black text-sm font-bold mb-2"
                htmlFor="quantity"
              >
                <span className="label-text">Product Quantity</span>
              </label>
              <input
                type="number"
                placeholder="Product Quantity"
                className="shadow border rounded w-full py-2 px-3 bg-transparent ring-1 ring-stone-400 text-black focus:outline-none focus:shadow-outline"
                {...register('quantity')}
              />
              
            </div>
            {/* price */}
            <div className="mb-4">
              <label
                className="block text-black text-sm font-bold mb-2"
                htmlFor="price"
              >
                <span className="label-text">Product Price</span>
              </label>
              <input
                type="number"
                placeholder="Product Price"
                className="shadow border rounded w-full py-2 px-3 bg-transparent ring-1 ring-stone-400 text-black focus:outline-none focus:shadow-outline"
                {...register('price', )}
              />

             
            </div>
            {/* image url */}
            <div className="mb-4">
              <label
                className="block text-black text-sm font-bold mb-2"
                htmlFor="imageUrl"
              >
                <span className="label-text">Product Image URL</span>
              </label>
              <input
                type="text"
                placeholder="Product Image URL"
                className="shadow border rounded w-full py-2 px-3 bg-transparent ring-1 ring-stone-400 text-black focus:outline-none focus:shadow-outline"
                {...register('image', )}
              />

              
            </div>

          
            {/* description */}
            <div className="mb-6">
              <label
                className="block text-black text-sm font-bold mb-2"
                htmlFor="description"
              >
                <span className="label-text">Product description</span>
              </label>
              <input
                type="text"
                placeholder="Product description"
                className="shadow border rounded w-full py-2 px-3 bg-transparent ring-1 ring-stone-400 text-black focus:outline-none focus:shadow-outline"
                {...register('description')}
              />

              
            </div>
            {/* submit button */}
            <div className="form-control mt-6">
              <button
                className="bg-black hover:text-amber-400 duration-200 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                type="submit"
              >
                Edit Product
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;