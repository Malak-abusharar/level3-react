import Footer from "../component/Footer";
import Header from "../component/Header";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
export default function SignUp() {
  return (
    <div>
      <Helmet>
        <title>Sign Up Page</title>
      </Helmet>
      <Header />
      <main>
        <form>
          <input required placeholder="email" type="email" />
          <input required placeholder="password" type="password" />
          <button>Sign up</button>
          <p className="account">
            <Link to="/Signin">Sign In</Link>
          </p>
        </form>
      </main>{" "}
      <Footer />
    </div>
  );
}
