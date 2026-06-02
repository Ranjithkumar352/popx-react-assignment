import { useEffect,useState } from "react";
import MobileLayout from "../components/MobileLayout";
import "../styles/account.css";
const Account=()=>{

 const [user,setUser]=useState({});

 useEffect(()=>{

   const data=JSON.parse(
     localStorage.getItem("user")
   );

   if(data){
      setUser(data);
   }

 },[]);

 return(
   <MobileLayout>

    <div className="account-page">

      <div className="account-header">
        Account Settings
      </div>

      <div className="profile-section">

        <img
          src="https://i.pravatar.cc/100?img=12"
          alt=""
        />

        <div>

          <h3>{user.name}</h3>

          <p>{user.email}</p>

        </div>

      </div>

      <p className="description">

        Lorem Ipsum Dolor Sit Amet,
        Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor
        Invidunt Ut Labore Et Dolore
        Magna Aliquyam Erat.

      </p>

    </div>

   </MobileLayout>
 );
};

export default Account;