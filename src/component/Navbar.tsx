import { NavLink } from "react-router-dom";
import { ReactNode } from "react";

function Navbar() {
  return (
    <nav className="">
      <ul className="flex gap-4 sm:gap-8 px-4 py-6 items-center justify-center text-base">
        <li>
          <Customlink to="/">Home</Customlink>
        </li>
        <li>
          <Customlink to="/projects">Projects</Customlink>
        </li>
        <li>
          <Customlink to="/about">About</Customlink>
        </li>
        <li>
          <Customlink to="/contact">Contact</Customlink>
        </li>
      </ul>
    </nav>
  )
}

// Assigns types for Customlink
interface CustomlinkProps {
  to: string;
  children: ReactNode;
}

// Simplifies the links for navbar, allowing for one point of control
function Customlink({ to, children }: CustomlinkProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `text-sm sm:text-base lg:text-lg transition duration-250 
            ${
              isActive
                ? "text-neutral-50 pointer-events-none cursor-default"
                : "text-neutral-50/50 hover:text-neutral-50"
            }`
      }
    >
      {children}
    </NavLink>
  );
}

export default Navbar;
