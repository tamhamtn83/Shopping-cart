import { useState, useEffect } from "react";

async function GetStoreData() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) {
      throw new Error("Error:  ");
    }
    const data = response.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}

export default GetStoreData;
