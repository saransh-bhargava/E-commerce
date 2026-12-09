import React, { useEffect, useState } from "react";
import ChipsNavigationSkeleton from "../SkeletonUI/ChipsNavigationSkeleton.jsx";

const ChipsNavigation = () => {
  let [categoryData, setCategoryData] = useState([]);
  let [loading, setLoading] = useState(true);

  async function getData() {
    try {
      setLoading(true);
      let apidata = await fetch(getApi());
      let data = await apidata.json();
      setCategoryData(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(function () {
    getData();
  }, []);

  if (loading) {
    return <ChipsNavigationSkeleton />;
  }

  return (
    <div className="w-full bg-white py-4 ">
      <div className="flex gap-3 overflow-x-auto px-4 whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categoryData.map(function (catgroyObj) {
          return (
            <p key = {catgroyObj.slug} className="shrink-0  cursor-pointer rounded-full border border-gray-200 bg-gray-50 px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-900 hover:text-white">
              {catgroyObj.name}
            </p>
          );
        })}
      </div>
    </div>
  );
};

function getApi() {
  return "https://dummyjson.com/products/categories";
}

export default ChipsNavigation;
