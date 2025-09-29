import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TodoHome } from "./components/to-do-home";
import { UserRegister } from "./components/user-register";
import { UserLogin } from "./components/user-login";
import { UserDashboard } from "./components/user-dashboard";
import { AddAppointment } from "./components/add-appointment";
import { EditAppointment } from "./components/edit-appointment";
import { useCookies } from "react-cookie";




export default function App() {

  const [,,removeCookie] =useCookies(["user_id"])

  function handleRemoveClick(){
    removeCookie("user_id")
    window.location.href="/"
  }
  return (
    <>
      <BrowserRouter>
      <header className=" p-3 d-flex justify-content-between align-items-center border border-2 position-sticky top-0 text-center">
        <div><h3 className="text-white ">To-Do Application</h3></div>
        <div><button onClick={handleRemoveClick} className="bi bi-house btn btn-primary"></button></div>
      </header>
      <section className="p-1 mt-1 " style={{height:"100vh"}}>
      <Routes>
        <Route path="/" element={<TodoHome/>}></Route>
        <Route path="user-register" element={<UserRegister/>}></Route>
        <Route path="user-login" element={<UserLogin/>}></Route>
        <Route path="user-dashboard" element={<UserDashboard/>}></Route>
        <Route path="add-appointment" element={<AddAppointment/>}></Route>
        <Route path="edit-appointment/:id" element={<EditAppointment/>}></Route>
      </Routes>
      </section>
      </BrowserRouter>
    </>
  )
}

