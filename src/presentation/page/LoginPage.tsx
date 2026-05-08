import { useDispatch, useSelector } from "react-redux";
import LoginForm from "../components/Molecule/Form/LoginForm";
import logoApp from "/LogoApp.png";
import logoAppDark from "/LogoApp_White.png";
import bumnLogo from "/bumn.png";
import {
  loginFailure,
  loginRequest,
  loginSuccess,
} from "../../redux/actions/authActions";
import { LoginUseCase } from "../../domain/usecases/auth/LoginUseCase";
import Swal from "sweetalert2";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthRepositoryImpl } from "../../data/repositories/auth/AuthRepositoryImpl";

const authRepository = new AuthRepositoryImpl();
const loginUseCase = new LoginUseCase(authRepository);

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const state = useSelector((state: any) => state.authReducer);

  const handleLogin = async (email: string, password: string) => {
    dispatch(loginRequest());
    await loginUseCase
      .execute(email, password)
      .then((user) => {
        dispatch(loginSuccess(user));
        const Toast = Swal.mixin({
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          didOpen: (toast) => {
            toast.onmouseenter = Swal.stopTimer;
            toast.onmouseleave = Swal.resumeTimer;
          },
        });
        Toast.fire({
          icon: "success",
          title: "Signed in successfully",
        });
        navigate("/dashboard");
      })
      .catch((err) => {
        let message = err.message;
        if (err.response) {
          message = err.response.data.message;
        }
        Swal.fire({
          title: "Login Gagal!",
          text: message,
          icon: "error",
        });
        dispatch(loginFailure(message));
      });
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token == null) {
      navigate("/login");
    } else {
      navigate(`/dashboard`);
    }
  }, [navigate]);

  return (
    <>
      <div className="min-h-screen flex md:items-start justify-center overflow-hidden dark:bg-darksurface1">
        <div className="hidden lg:flex relative w-full h-screen">
          <img
            src={logoApp}
            alt="logo perusahaan"
            className="absolute w-1/6 max-w-[100px] text-white z-[100] text-center top-[10px]	left-[10px] ml-5"
          />
          <img
            src={bumnLogo}
            alt="logo perusahaan"
            className="absolute w-1/6 max-w-[200px]  text-white z-[100] text-center top-[20px]	right-[10px] ml-5"
          />
          <div className="w-full bg-login bg-cover"> </div>
          <h2 className="absolute text-white z-[100] text-center bottom-[80px]	ml-5">
            farewell
          </h2>
          <h5 className="absolute text-white z-[100] text-center bottom-[50px] 	ml-5">
            Aplikasi farewell PT SUCOFINDO (Persero)
          </h5>

          <div className="absolute inset-0 z-1 bg-gradient-to-t from-black opacity-40 to-white "></div>
        </div>
        <div className="w-full md:w-3/4 lg:w-2/4 lg:min-w-[500px] lg:max-w-[1000px] flex items-center justify-center flex-col-reverse md:flex-col">
          <div className="w-full flex items-center justify-end">
            <img
              src={logoApp}
              alt="logo perusahaan"
              className="w-1/6 m-5 mb-2 block dark:hidden"
            />
            <img
              src={logoAppDark}
              alt="logo perusahaan"
              className="w-1/6 m-5 mb-2 hidden dark:block"
            />
          </div>
          <div className="w-full  bg-surface dark:bg-darksurface1 p-10 flex justify-center items-start flex-col rounded-lg ">
            <h3 className="text-center">farewell</h3>
            <LoginForm onSubmit={handleLogin} loading={state.loading} />
            {import.meta.env.VITE_NODE_ENV != "production" && (
              <div className="badge bg-red-600 dark:bg-red-500 w-full h-fit p-3 rounded-lg mt-5">
                <p className="text-white text-center">Khusus Uji Coba</p>
              </div>
            )}

            <div className="w-full flex justify-center items-center flex-col mt-4 gap-3">
              <div className="w-[100%] h-[2px] bg-grey1"></div>
              <p className="text-center w-100 text-grey2">
                © PT SUCOFINDO (Persero) All Right Reserved 2024
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
