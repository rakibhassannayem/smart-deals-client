import { use } from "react";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";

const Register = () => {
  const { signInUser, signInWithGoogle } = use(AuthContext);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    signInUser()
      .then((result) => {
        navigate("/");
        console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleGoogleSignIn = (e) => {
    e.preventDefault();
    signInWithGoogle()
      .then((result) => {
        navigate("/");
        console.log(result);
        const newUser = {
          name: result.user.displayName,
          email: result.user.email,
          image: result.user.photoURL,
        };

        // create user in the database
        fetch("https://smart-deals-server-iota.vercel.app/users", {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("data after user save", data);
          });
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="text-center flex items-center justify-center mt-10">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <h2 className="text-2xl font-bold">Register</h2>
        <p>
          Allready Have an account?{" "}
          <NavLink to={"/login"} className="font-bold text-primary">
            Login
          </NavLink>
        </p>

        <label className="label">Name</label>
        <input
          type="text"
          name="name"
          className="input"
          placeholder="Enter your name"
        />

        <label className="label">Email</label>
        <input
          type="email"
          name="email"
          className="input"
          placeholder="Enter your email"
        />

        <label className="label">PhotoURL</label>
        <input
          type="text"
          name="photo"
          className="input"
          placeholder="Enter your photoUrl"
        />

        <label className="label">Password</label>
        <input
          type="password"
          name="password"
          className="input"
          placeholder="Enter your password"
        />

        {/* divider  */}
        <div className="flex w-full flex-col">
          <button onClick={handleRegister} className="btn btn-neutral mt-4">
            Register
          </button>
          <div className="divider">OR</div>
          {/* Google */}
          <button
            onClick={handleGoogleSignIn}
            className="btn bg-white text-black border-[#e5e5e5]"
          >
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            Login with Google
          </button>
        </div>
      </fieldset>
    </div>
  );
};

export default Register;
