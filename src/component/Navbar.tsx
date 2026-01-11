import { NavLink } from "react-router-dom";
import { ReactNode } from "react";

function Navbar() {
  return (
    <nav className="nav">
      <ul className="flex sticky p-[40px] items-center justify-center text-[16px]">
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
        `ml-[20px] mr-[20px] transition duration-250 text-xl 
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
