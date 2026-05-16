import React, { useState } from "react";
import { AiFillHtml5 } from "react-icons/ai";
import { BsApple } from "react-icons/bs";
import { FaReact, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";

function App() {
  const [email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleCheck = (e) => {
    e.preventDefault();
    if (!email || !Password) {
      alert("please fill all data");
    } else {
      alert("Successfully");
    }
  };
  return (
    <div>
      <div className="main">
        <div className="box">
          <div>
            <span>
              {" "}
              <FaReact className="f1" /> <AiFillHtml5 className="f1" />
            </span>
            <div className="b1">
              Simple
              <br />
              Login Form in
              <br />
              ReactJs
            </div>
          </div>
          <form className="root" onSubmit={handleCheck}>
            <h4 className="login">Login in With</h4>

            <div className="d2">
              <button className="b2">
                <FcGoogle className="g1" size={17} />
                <span> Google</span>
              </button>
              <button className="b2">
                <BsApple className="g2" size={17} />
                <span>Apple</span>
              </button>
            </div>

            <div className="d3">
              <hr className="h11"></hr>
              <span className="or">or</span>
              <hr className="h22"></hr>
            </div>

            <div>
              <div>
                <input
                  style={{ color: "purple" }}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                  placeholder="Email address"
                  className="input1"
                />{" "}
                <MdOutlineEmail className="e1" />
              </div>
              {/* <input
                type={Password? "text" : "password" }
                value={Password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                placeholder="Password"
                className="input2"
              /> */}
              <input
                type={showPassword ? "text" : "password"}
                value={Password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="input2"
              />
              <RiLockPasswordLine className="e2" />
              {/* <FaRegEyeSlash className="e3" /> */}
              <h1
                className="e3"
                onClick={() => setShowPassword(!showPassword)}
              />
            </div>
            <h5 className="fp1">Forgot password?</h5>
            <button className="but1" type="submit" value="submit">
              Log In
            </button>
            <h5 className="an1">
              Don't have an account? <span className="an2">Sign Up</span>
            </h5>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
