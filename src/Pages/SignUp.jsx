import Footer from "../component/Footer";
import Header from "../component/Header";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { auth } from "../firebase/Config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from 'react';
import { useNavigate } from "react-router";
import {updateProfile } from "firebase/auth";

export default function SignUp() {
  let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorr, setErrorr] = useState(false);
  const [MessageErrorr, setMessageErrorr] = useState("");
  const [userName, setUserName] = useState("");

  return (
    <div>
      <Helmet>
        <title>Sign Up Page</title>
      </Helmet>
      <Header />
      <main>
        <form>
           <p>Create a new account</p>
            <input onChange={(eo) => {
            setUserName(eo.target.value)
          }
          }
           required placeholder="user name" type="text" />
          <input onChange={(eo) => {
            setEmail(eo.target.value)
          }
          } required placeholder="email" type="email" />
          <input onChange={(eo) => {
            setPassword(eo.target.value)
          }
          } required placeholder="password" type="password" />
          <button onClick={(eo) => {
              eo.preventDefault();
              createUserWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                  // Signed up
                  const user = userCredential.user;
                  updateProfile(auth.currentUser, {
  displayName: userName, photoURL: "https://example.com/jane-q-user/profile.jpg"
}).then(() => {
  // Profile updated!
  // ...
  console.log("update done")
}).catch((error) => {
  // An error occurred
    console.log("update fail")
});
                  navigate("/");
                  // ...
                  console.log(user)
                  console.log("success")
                })
                .catch((error) => {
                  const errorCode = error.code;
                  const errorMessage = error.message;
                  // ..
                  setErrorr(true);
                   switch(errorCode){
                  case "auth/invalid-email":
                    setMessageErrorr("wrong email");
                  break;
                  case "auth/invalid-credential":
                     setMessageErrorr("wrong password");
                  break;
                  case "auth/too-many-requests":
                       setMessageErrorr("try later!");
                  break;
                  case "auth/missing-password":
                       setMessageErrorr("enter password");
                  break;
                    case "auth/weak-password":
                       setMessageErrorr("weak password");
                  break;
                  default: 
setMessageErrorr("error");
                 }
                });
            }}>Sign up</button>
          <p className="account">
            <Link to="/Signin">Sign In</Link>
          </p>
          {errorr && <p>{MessageErrorr}</p> }
        </form>
      </main>
      <Footer />
    </div>
  );
}
