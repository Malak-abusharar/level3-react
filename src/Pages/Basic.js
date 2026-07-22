import Content from "../component/Content";
import Footer from "../component/Footer";
import Header from "../component/Header";
import { Helmet} from 'react-helmet-async';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from "../firebase/Config";

export default function Basic() {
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
      content="Basic Page"
    />
      </Helmet>
<Header/>
{/* <Content data="Basic"/> */}
<main>
  <div  className='basic-page'>
    <p>User Name: {user.displayName}</p>
    <p>Email: {user.email}</p>
    <p>Account Created: {user.metadata.creationTime}</p>
      <p>Last sign in: {user.metadata.lastSignInTime}</p>
<button className='delete'>Delete Acconut</button>
  </div>
</main>
<Footer/>
    </>
  )
}
