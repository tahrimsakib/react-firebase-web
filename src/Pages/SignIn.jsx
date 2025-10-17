import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { auth } from "../Firebase/Firebase.init";
import { toast } from "react-toastify";
import { NavLink } from "react-router";

const googleProvider = new GoogleAuthProvider();

const SignIn = () => {
  const [show, setShow] = useState(false);
  const [user, setUser] = useState(null);

  const handleSignIn = (e) => {
    e.preventDefault();
    const email = e.target.email?.value;
    const password = e.target.password?.value;

    console.log("asodfhasdjflskdj", { password, email });

    signInWithEmailAndPassword(auth, email, password)
      .then((res) => {
        console.log(res);
        toast.success("hurrryyyyyy!!!");
        setUser(res.user);
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
  };

  const handleSignOut = () => {
    signOut(auth)
      .then((res) => {
        console.log(res);
        setUser(null);
        toast.success("hurrryyyyyy!!!");
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
  };

  const handleSignUpGoogle = () => {
    signInWithPopup(auth, googleProvider)
      .then((res) => {
        console.log(res);
        setUser(res.user);
        toast.success("hurrryyyyyy!!!");
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Sign In now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            {user ? (
              <div>
                <img
                  className="w-22 rounded-full"
                  src={
                    user?.photoURL ||
                    "https://i.pinimg.com/736x/80/fe/bd/80febd905b07acd576babfdf343e1e0e.jpg"
                  }
                  alt=""
                />
                <h2>{user?.email} </h2>
                <h2>{user?.displayName || "who i am"} </h2>
                <button onClick={handleSignOut} className="my-btn">
                  {" "}
                  Sign Out{" "}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSignIn}>
                <fieldset className="fieldset">
                  <label className="label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="input"
                    placeholder="Email"
                  />
                  <div className="relative">
                    <label className="label">Password</label>
                    <input
                      type={show ? "text" : "password"}
                      name="password"
                      className="input"
                      placeholder="Password"
                    />
                    <span
                      className=" absolute top-[30px] right-6"
                      onClick={() => {
                        setShow(!show);
                      }}
                    >
                      {show ? <FaEyeSlash /> : <FaEye />}
                    </span>
                  </div>{" "}
                  <div>
                    <a className="link link-hover">Forgot password?</a>
                  </div>
                  <button className="my-btn">Sign In</button>
                  <button
                    type="button"
                    onClick={handleSignUpGoogle}
                    className="my-btn "
                  >
                    <svg
                      aria-label="Google logo"
                      width="16"
                      height="16"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 512 512"
                    ></svg>
                    Login with Google
                  </button>
                </fieldset>

                <p>
                  go to sign up{" "}
                  <NavLink className={`text-blue-700`} to={"/signup"}>
                    sign up
                  </NavLink>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
