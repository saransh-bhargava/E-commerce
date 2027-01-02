import React , {useState , useEffect} from "react";

const useGetProduct = (id) => {
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);

  async function getData() {
    try {
      setLoading(true);
      let apiData = await fetch(getApi(id));
      let data = await apiData.json();
      setProductData(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(
    function () {
      getData();
    },
    [id],
  );
  return { productData, loading };
};

function getApi(id) {
  return `https://dummyjson.com/products/${id}`;
}


export default useGetProduct;
