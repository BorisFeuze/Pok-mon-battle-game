import { Link, NavLink } from "react-router";
import logo from "../../assets/vecteezy_pokemon-logo-png-pokemon-icon-transparent-png_27127571.png";
import { useAuthor } from "@/context";
// import { toast } from "react-toastify";
const Navbar = () => {
  const { signedIn, handleSignOut } = useAuthor();
  // const { hangleSignout } = useAuth();
  // const handleSignOut = async () => {
  //   try {
  //     await handleSignOut();
  //   } catch (error) {
  //     if (error instanceof Error) {
  //       toast.error(error.message);
  //     } else {
  //       toast.error("Error logging out");
  //     }
  //   }
  return (
    <div className="navbar bg-base-100">
      <div className="flex-1">
        <NavLink to="/" className="">
          <img
            className="w-[10%] min-w-30  my-auto object-center flex mb-6 drop-shadow-lg hover:scale-105 transition-transform duration-300"
            src={logo}
            alt=""
          />
        </NavLink>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 gap-4">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "active bg-yellow-400" : ""
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/battle"
              className={({ isActive }) =>
                isActive ? "active  bg-yellow-400" : ""
              }
            >
              Battle
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/leaderboard"
              className={({ isActive }) =>
                isActive ? "active  bg-yellow-400" : ""
              }
            >
              Leaderboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/register"
              className={({ isActive }) =>
                isActive ? "active  bg-yellow-400" : ""
              }
            >
              Register
            </NavLink>
          </li>
          <li>
            {!signedIn ? (
              <button>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    isActive ? "active  bg-yellow-400" : ""
                  }
                >
                  Login
                </NavLink>
              </button>
            ) : (
              <button className="bg-yellow-400" onClick={handleSignOut}>
                Logout
              </button>
            )}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
