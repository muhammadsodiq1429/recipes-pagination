import { memo } from "react";
import { GoSearch } from "react-icons/go";
import { Link, NavLink } from "react-router-dom";
import { IoCartOutline } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { change } from "../../lib/features/searchSlice";

const Header = () => {
  const dispatch = useDispatch();

  return (
    <header className="header bg-green-400 sticky top-0 z-50">
      <nav className="navbar container flex items-center h-20 gap-7">
        <div className="navbar__logo">
          <Link to={"/"}>
            <span className="text-3xl">Logo</span>
          </Link>
        </div>
        <ul className="flex gap-1 items-center flex-1">
          <li>
            <NavLink
              className={({ isActive }) =>
                `font-medium px-2 ${
                  isActive ? "rounded-sm bg-green-200" : "text-white"
                }`
              }
              to={"/"}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) =>
                `font-medium px-2 ${
                  isActive ? "rounded-sm bg-green-200" : "text-white"
                }`
              }
              to={"/shop"}
            >
              Shop
            </NavLink>
          </li>
        </ul>
        <div className="navbar__actions flex gap-2">
          <button className="navbar__actions__search py-1 px-2 bg-green-100 border border-transparent rounded-md flex items-center gap-1 focus-within:border-green-500 focus-within:outline-2 focus-within:outline-green-300 max-[650px]:border-none max-[650px]:outline-none max-[650px]:cursor-pointer">
            <GoSearch />
            <input
              type="text"
              name=""
              id=""
              placeholder="Search..."
              className="outline-none max-[650px]:hidden"
              onChange={(e) => dispatch(change(e.target.value))}
            />
          </button>
          <button className="navbar__actions__cart text-2xl bg-green-100 p-1 rounded-md border border-green-500 cursor-pointer">
            <IoCartOutline />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default memo(Header);
