const Navbar = () => {
    return (
        <>
         <div className="navbar  bg-neutral text-neutral-content shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-neutral-content text-xl hover:text-primary">DevTinder</a>
  </div>
  <div className="flex gap-2">
    <div className="dropdown dropdown-end mx-5 text-neutral-content">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
      <ul
        tabIndex={-1}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-black">
        <li>
          <a className="justify-between text-dark">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a className="text-dark">Settings</a></li>
        <li><a className="text-dark">Logout</a></li>
      </ul>
    </div>
  </div>
</div>
        </>
    )
}
export default Navbar;