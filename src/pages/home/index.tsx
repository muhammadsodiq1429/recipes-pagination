import { memo /* useState */ } from "react";
import { useFetch } from "../../hooks/useFetch";
import type { IResponseRecipe } from "../../types";
import { FaStar } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa6";
import { useSearchParams } from "react-router-dom";
import { CiStopwatch } from "react-icons/ci";
import { useSelector } from "react-redux";
import type { RootState } from "../../lib";

const Home = () => {
  const buttonClass = "px-2 border border-green-500 rounded-sm cursor-pointer";
  const search = useSelector((state: RootState) => state.search.value);
  const [params, setParams] = useSearchParams();
  const limit = 8;
  const skip = Number(params.get("skip") || 0);
  const tag = params.get("tag") || "";
  const { data: tags } = useFetch<string[]>("recipes/tags");
  const { data } = useFetch<IResponseRecipe>(
    `recipes/${tags?.includes(tag) ? `tag/${tag}` : ""}${
      search ? `search?q=${search}` : ""
    }`,
    {
      limit,
      skip: skip * limit,
      select: "image,name,rating,difficulty,id,cookTimeMinutes",
    }
  );
  const page = Math.ceil((data?.total || 0) / limit);

  const handleTag = (tag: string) => {
    params.delete("skip");
    if (tag === "") {
      params.delete("tag");
    } else params.set("tag", tag);
    setParams(params);
    params.set("skip", skip.toString());
  };
  const handlePage = (i: number) => {
    setParams(params);
    if (i === 0) {
      params.delete("skip");
    } else {
      params.set("skip", i.toString());
    }
    setParams(params);
  };

  if (data?.recipes.length === 0) {
    return <h1 className="text-5xl text-center my-5">Recipes not found</h1>;
  }
  return (
    <div className="Home container">
      <div className="tags flex overflow-x-auto text-nowrap no-scrollbar p-2 bg-green-200 my-5 select-none">
        <span
          className={`px-2 rounded-md cursor-pointer ${
            tag === "" ? "bg-white" : ""
          }`}
          onClick={() => handleTag("")}
        >
          All
        </span>
        {tags?.map((item, i) => (
          <span
            className={`px-2 rounded-md cursor-pointer ${
              item === tag ? "bg-white" : ""
            }`}
            key={i}
            onClick={() => handleTag(item)}
          >
            {item}
          </span>
        ))}
      </div>
      <div className="wrapper grid grid-cols-4 gap-4 max-[1000px]:grid-cols-3 max-[800px]:grid-cols-2 max-[550px]:grid-cols-1">
        {data?.recipes?.map((item) => {
          const { image, name, rating, difficulty, id, cookTimeMinutes } = item;
          // const residue = ((rating - Math.floor(rating)) * 100).toFixed(0);

          return (
            <div className="card shadow overflow-hidden rounded-2xl" key={id}>
              <div className="card__img rounded-2xl overflow-hidden">
                <img src={image} alt="" />
              </div>
              <div className="card__body p-2.5 text-nowrap">
                <h3 className="text-[20px] font-medium" title={name}>
                  {name}
                </h3>
                <div className="rating mt-2 mb-1">
                  <div className="flex gap-1">
                    {Array(Math.floor(rating))
                      .fill("")
                      .map((_, i) => (
                        <FaStar className="text-amber-300" key={i} />
                      ))}
                    {Array(5 - Math.floor(rating))
                      .fill("")
                      .map((_, i) => (
                        <FaRegStar className={`text-amber-300`} key={i} />
                      ))}
                  </div>
                </div>
                <div className="flex justify-between">
                  <span
                    className={`px-2 rounded-2xl ${
                      difficulty === "Easy"
                        ? "bg-green-300 text-green-900"
                        : "bg-yellow-300 text-yellow-900"
                    }`}
                  >
                    {difficulty}
                  </span>
                  <span className="flex items-center">
                    <CiStopwatch className="text-xl" /> {cookTimeMinutes}min
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="pagination mt-4 flex gap-0.5 justify-self-center">
        <button
          className={`${buttonClass} disabled:opacity-50 disabled:cursor-not-allowed`}
          onClick={() => {
            params.set("skip", (skip - 1).toString());
            setParams(params);
          }}
          disabled={skip === 0}
        >
          &#10094;
        </button>
        {Array(page)
          .fill("")
          .map((_, i) => (
            <button
              className={`${buttonClass} ${i === skip ? "bg-green-300" : ""}`}
              key={i}
              onClick={() => handlePage(i)}
            >
              {i + 1}
            </button>
          ))}
        <button
          className={`${buttonClass} disabled:opacity-50 disabled:cursor-not-allowed`}
          onClick={() => {
            params.set("skip", (skip + 1).toString());
            setParams(params);
          }}
          disabled={skip === page - 1}
        >
          &#10095;
        </button>
      </div>
    </div>
  );
};

export default memo(Home);
