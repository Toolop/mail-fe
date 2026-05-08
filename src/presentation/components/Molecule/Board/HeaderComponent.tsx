import { useNavigate } from "react-router-dom";
import { FaUser, FaUserCircle } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { FiLogOut } from "react-icons/fi";
import { RxHamburgerMenu } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import { RoleUserDetailEntities } from "../../../../domain/entities/user/RoleUserEntities";
import { updateActiveRole } from "../../../../redux/actions/authActions";
// import ProfileModal from "../popup/PopupProfile";

interface HeaderProps {
  handleClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ handleClick }) => {
  const ref = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [dropdown, setDropdown] = useState(false);
  const state = useSelector(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (state: any) => state.authReducer && state.authReducer
  );
  const [activeRole, setActiveRole] = useState<number>(
    state.auth.activeRole.id
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("auth");
    localStorage.removeItem("sidebarId");
    navigate("/login");
  };

  const handleRoleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    if (state.auth.activeRole.id) {
      setActiveRole(state.auth.activeRole.id);
    }
    const newRoleId = Number(event.target.value);
    setActiveRole(newRoleId);
    dispatch(updateActiveRole(newRoleId));
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className=" flex justify-between items-center p-2 pr-5 pl-5 w-full bg-surface dark:bg-darksurface1">
      <div className="flex gap-3 items-center justify-center">
        {/* <button className="block sm:hidden" > */}
        <button className="block sm:hidden" onClick={handleClick}>
          <RxHamburgerMenu className="text-[30px]" />
        </button>

        <div className="flex items-center justify-center">
          {/* <img
            classNamesrc={logoApp}
            ="w-100 max-w-[40px] h-auto hidden md:block"
          /> */}
          <div className="flex items-center justify-center">
            <h5 className="font-extrabold">farewell</h5>
          </div>
        </div>
        {import.meta.env.VITE_NODE_ENV != "production" && (
          <div className="badge bg-red-600 dark:bg-red-500 w-fit h-full p-3 rounded-lg ">
            <p className="text-white text-center">Khusus Uji Coba</p>
          </div>
        )}
      </div>

      <div className="bg-surface dark:bg-darksurface1  rounded-full text-primary dark:text-darkprimary relative">
        <button onClick={() => setDropdown(!dropdown)}>
          <div className="flex gap-3 items-center justify-center">
            <div className="flex-col justify-start items-center text-left hidden md:flex">
              {state.loading ? (
                <div className=" w-[150px] h-[20px] border-b animate-pulse">
                  <div className="h-5 bg-gray-200 rounded-md dark:bg-gray-700 w-full"></div>
                </div>
              ) : (
                <p className="w-full">{state.auth?.name}</p>
              )}
            </div>
            <div className=" rounded-full flex items-center justify-center">
              <FaUserCircle className="w-[40px] h-[40px]" />
            </div>
          </div>
        </button>
        {dropdown ? (
          <div
            className="w-fit h-fit right-0 mt-4 z-50 absolute bg-surface dark:bg-darksurface1 rounded-lg p-4 shadow-lg"
            ref={ref}
          >
            <div className="min-w-[175px]">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
                  Viewing as
                </label>
                <select
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md 
                            bg-white dark:bg-gray-800 text-gray-700 dark:text-white focus:outline-none focus:ring-2 
                            focus:ring-primary-500 dark:focus:ring-primary-400"
                  value={activeRole}
                  onChange={handleRoleChange}
                >
                  {state.auth.roles.map((role: RoleUserDetailEntities) => {
                    const roleDetail = role.Role;
                    return (
                      <option key={roleDetail.id} value={roleDetail.id}>
                        {roleDetail.name}
                      </option>
                    );
                  })}
                </select>
              </div>
              <button
                className="flex gap-3 py-2 mt-3 px-5 w-full justify-start items-center"
                onClick={() => {
                  //   setPopUp(!popup);
                }}
              >
                <FaUser />
                <p>Profile</p>
              </button>
              <button
                onClick={() => {
                  handleLogout();
                }}
                className="flex gap-3 py-2 px-5  w-full justify-start items-center"
              >
                <FiLogOut />
                <p>Logout</p>
              </button>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
      {/* <ProfileModal setShowModal={setPopUp} showModal={popup} /> */}
    </div>
  );
};

export default Header;
