import { useSelector, useDispatch } from "react-redux";
import { removeUser } from "../utils/userSlice.js";
import { Link } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../utils/constants.js";

const Navbar = () => {
  const user = useSelector((state) => state.user);
const dispatch = useDispatch();
const navigate = useNavigate();
  const handleLogout = async() => {
    try{
      await axios.post(`${BASE_URL}/logout`,{withCredentials: true});
dispatch(removeUser())
navigate('/login');
    } catch (error) {
      console.error(error);
    }
    // Implement logout logic here
  };
    return (
        <>
         <div className="navbar  bg-neutral text-neutral-content shadow-sm">
  <div className="flex-1">
    <Link to="/" className="btn btn-ghost text-neutral-content text-xl hover:text-primary">DevTinder</Link>
  </div>
  <div className="flex gap-2">
    <p>{user?.firstName || "fdd"}</p>
    {user && <div className="dropdown dropdown-end mx-5 text-neutral-content">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="user photo"
            src={user?.avatar || ""} />
        </div>
      </div>
      <ul
        tabIndex={-1}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-black">
        <li>
          <Link to="/profile" className="justify-between text-dark">
            Profile
            <span className="badge">New</span>
          </Link>
        </li>
        <li><a className="text-dark">Settings</a></li>
        <li><a className="text-dark" onClick={handleLogout}>Logout</a></li>
      </ul>
    </div>}
  </div>
</div>
        </>
    )
}
export default Navbar;