import { useState, useEffect } from "react";

async function GetStoreData() {
    const response = await fetch("https://fakestoreapi.com/products")
    const data = response.json()
    return data;
}

export default GetStoreData