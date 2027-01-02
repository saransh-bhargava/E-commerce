import React, {useState, useEffect} from "react";

const useGetPLP = (slug) => {
  const [productData, setProductData] = useState([]);
  const [loading, setLoading] = useState(true);
  async function getData() {
    try {
      setLoading(true);
      let apiData = await fetch(getApi(slug));
      let data = await apiData.json();
      setProductData(data.products);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    getData();
  }, []);

  return { productData, loading };
};

function getApi(slug) {
  if (slug) {
    return `https://dummyjson.com/products/category/${slug}`;
  } else {
    return `https://dummyjson.com/products`;
  }
}

export default useGetPLP;
