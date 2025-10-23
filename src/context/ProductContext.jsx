import React, { createContext, useContext, useState, useEffect } from "react";
import mockProducts from "../data/mockProducts";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  // Load saved data from localStorage if available
  const [products, setProducts] = useState(() => {
    const stored = localStorage.getItem("products");
    return stored ? JSON.parse(stored) : mockProducts;
  });

  // Whenever products change, save to localStorage
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Log products to console whenever they change
  useEffect(() => {
    console.log("Current Products:", products);
  }, [products]);

  // Add new product to global list
  const addProduct = (p) => {
    const newProduct = {
      ...p,
      id: Date.now(),
      status: "active",
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  // Delete product
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };
  return (
    <ProductContext.Provider value={{ products, addProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
