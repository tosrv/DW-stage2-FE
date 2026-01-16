import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export function Header() {
  return (
    <div className="w-full flex justify-center border-b sticky top-0 z-10 backdrop-blur-3xl">
      <section className="w-4xl flex justify-end gap-3 mt-3 pb-1 font-semibold mx-5">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>
        <Link to="/products" className="hover:text-blue-600">
          Products
        </Link>
        <Link to="/cart" className="hover:text-blue-600">
          Cart
        </Link>
        <ThemeToggle />
      </section>
    </div>
  );
}
