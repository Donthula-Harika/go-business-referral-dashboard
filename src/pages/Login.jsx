// // Login.jsx
// import {useState} from "react";
// import axios from "axios";
// import Cookies from "js-cookie";
// import {Navigate, useNavigate} from "react-router-dom";



// function Login(){
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
    
//     const navigate = useNavigate();
//     const [errorMsg, setErrorMsg] = useState("");    

//     const token = Cookies.get("jwt_token");

//     if (token !== undefined) {
//         return <Navigate to="/" replace />;
//     }



//     const handleSubmit = async () => {
//         try {
//             const response = await axios.post(
//                 "https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin",
//                 {
//                     email,
//                     password,
//                 }
//             );

//             console.log(response.data);

//             const token = response.data.data.token;

//             Cookies.set("jwt_token", token);
            

//             navigate("/");

//         } catch (error) {
//             console.log(error);
//             setErrorMsg(error.response.data.message);
//         }
//     };
    


//     return(
//         <div>
//             <h1>Go Business</h1>

//             <p>
//                 Sign in to open your referral dashboard.
//             </p>

//             <label htmlFor="email">
//                 Email
//             </label>

//             <br />

//             <input
//                 id="email"
//                 placeholder="you@example.com"
//                 value={email}
//                 onChange={e => setEmail(e.target.value)}
//             />

//             <br />
//             <br />

//             <label htmlFor="password">
//                 Password
//             </label>

//             <br />

//             <input
//                 id="password"
//                 type="password"
//                 value={password}
//                 onChange={e => setPassword(e.target.value)}
//             />

//             <br />
//             <br />
//             <p>{errorMsg}</p>

//             <button onClick={handleSubmit}>
//                 Sign in
//             </button>

//         </div>
//     );

// }



// export default Login;



// Login.jsx

import {useState} from "react";
import axios from "axios";
import Cookies from "js-cookie";
import {Navigate, useNavigate} from "react-router-dom";

import "../styles/Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  const token = Cookies.get("jwt_token");

  if (token !== undefined) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin",
        {
          email,
          password,
        }
      );

      console.log(response.data);

      const token = response.data.data.token;

      Cookies.set("jwt_token", token);

      navigate("/");
    } catch (error) {
      console.log(error);

      setErrorMsg(error.response.data.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">
          Go Business
        </h1>

        <p className="login-subtitle">
          Sign in to open your referral dashboard.
        </p>

        <label htmlFor="email">
          Email
        </label>

        <input
          id="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">
          Password
        </label>

        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {
          errorMsg && (
            <p className="error-message">
              {errorMsg}
            </p>
          )
        }

        <button
          className="login-btn"
          onClick={handleSubmit}
        >
          Sign in
        </button>
      </div>
    </div>
  );
}

export default Login;