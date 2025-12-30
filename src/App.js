import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import HomePage from "./HomePage";
import EventPage from "./EventPage";
import CreateEvent from "./CreateEvent";
import Registration from "./Registration";
import Login from "./Login";
import EventRegistration from "./RegistrationForm";
import RegistrationForm from "./RegistrationForm";



const NotFound = () => (
  <div style={{ textAlign: "center", padding: "50px", fontSize: "24px" }}>
    404 - Page Not Found
  </div>
);

function App() {
  return (
    // <div>
    //   <CreateEvent/>
    // </div>
   <BrowserRouter>
    <Routes>
        {/* Common Layout (Navbar + Outlet) */}
       <Route path="/" element={<Layout />}>
       <Route index element={<HomePage />} /> 
          <Route path="events" element={<EventPage/>} />
          <Route path="create" element={<CreateEvent />} /> 
          <Route path="Registration" element={<Registration/>}/>
          <Route path="Login" element={<Login/>}/>
          <Route path="/" element={<EventPage/>}/>
          <Route path="/register/:id" element={<RegistrationForm/>}/>

     </Route>
      </Routes>
   </BrowserRouter>
 );
}

export default App;
