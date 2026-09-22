import React, { useEffect, useState } from "react";

function UseEffect() {
    const [count, setCount] = useState(0);
    const [pointer, setPointer] = useState(1000);
    const [product, setProduct] = useState([]);

    useEffect(() => {

        // console.log("Hey...using useEffect hook, count=" + count);
        // console.log("Hey...using useEffect hook, pointer=" + pointer);

        async function fetchData() {
            try {
                const data = await fetch(
                    "https://fakestoreapi.com/products"
                );

                const jsonData = await data.json();

                console.log(jsonData);

                setProduct(jsonData);

            } catch (e) {
                console.log("Error is:", e);
            }
        }

        fetchData();

    }, []);

    return (
        <div>
            <h1>UseEffect</h1>

            <h2 style={{ color: "red" }}>
                count = {count}
            </h2>

            <h2 style={{ color: "green" }}>
                pointer = {pointer}
            </h2>

            <h2>Products</h2>

            {product.map((item) => (
                <div key={item.id}>
                    <h3>{item.title}</h3>
                    <p>Price: ${item.price}</p>
                </div>
            ))}
        </div>
    );
}

export default UseEffect;