import Header from "../component/Header";
import Footer from "../component/Footer";
import Content from "../component/Content";
import { Helmet} from 'react-helmet-async';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from "../firebase/Config";

export default function Frameworks() {
  const [user, loading, error] = useAuthState(auth);
  let navigate = useNavigate();
  useEffect(() => {
    if(!user){
    navigate("/")
    }})
  return (
      <>
      <Helmet>
        <title>Basic Page</title>
            <meta
      name="description"
      content="Frameworks Page"
    />
      </Helmet>
<Header/>
      <Content data="Frameworks"/>
  <Footer/>
    </>
  )
}
