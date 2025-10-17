import React, { useState } from "react";
import { auth } from "../Firebase/Firebase.init";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { GoogleAuthProvider } from "firebase/auth";

const googleProvider = new GoogleAuthProvider();

const SignUp = () => {
  const [show, setShow] = useState(false);
  const handleSignUp = (e) => {
    e.preventDefault();
    const email = e.target.email?.value;
    const password = e.target.password?.value;

    console.log("asodfhasdjflskdj", { password, email });

    if (password.length < 6) {
      toast.error("6 ta daw");
      return;
    }
    const redEx =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};:'",.<>\/?\\|`~]).{8,}$/;

    if (!redEx.test(password)) {
      toast.error("hoi naiiiiiiiiiiiii");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((res) => {
        console.log(res);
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
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSignUp}>
              <fieldset className="fieldset">
                <div>
                  <label className="label">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="input"
                    placeholder="Email"
                  />
                </div>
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
                </div>
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button type="button" onClick={handleSignUpGoogle} className="my-btn ">
                  <svg
                    aria-label="Google logo"
                    width="16"
                    height="16"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                  ></svg>
                  Login with Google
                </button>
                <button className="my-btn">Sign Up Now</button>
              </fieldset>
            </form>
          </div>
        </div>{" "}
        <div className="text-center lg:text-left">
          <h1 className="text-7xl font-bold">Sign UP Now!</h1>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
