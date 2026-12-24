import React, { useEffect, useState, useContext } from "react";
import ChipsNavigationSkeleton from "../SkeletonUI/ChipsNavigationSkeleton";
import { Link } from "react-router-dom";
import { ThemeContext } from "../ThemeContext/Theme";

const ChipsNavigation = () => {
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isLightTheme } = useContext(ThemeContext);

  async function getData() {
    try {
      setLoading(true);
      let apidata = await fetch(getApi());
      let data = await apidata.json();
      setCategoryData(data);
    } catch (err) {
      console.log(err);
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
    <div className={`w-full ${isLightTheme() ? "bg-white" : "bg-black"}  py-4 `}>
      <div className="flex gap-3 overflow-x-auto px-4 whitespace-nowrap hide-scrollbar">
        {categoryData.map(function (catgroyObj) {
          return (
            <Link
              key={catgroyObj.slug}
              to={`/category/${catgroyObj.slug}`}
              className={`shrink-0  cursor-pointer rounded-full border ${isLightTheme() ? "border-gray-200 bg-gray-50" : "border-gray-800 bg-gray-400"}  px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-900 hover:text-white`}
            >
              {catgroyObj.name}
            </Link>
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
