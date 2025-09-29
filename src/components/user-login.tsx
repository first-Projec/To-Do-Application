import { useFormik } from "formik"
import type { UserContracts } from "../contracts/user-contracts"
import axios from "axios"
import {Link, useNavigate } from "react-router-dom"
import * as yup from "yup"
import { useCookies } from "react-cookie"

export function UserLogin(){

    const navigate = useNavigate()
    const [,setCookie,] = useCookies(["user_id"])

    const formik = useFormik({
        initialValues:{
            user_id:'',
            password:''
        },
        onSubmit:(user:UserContracts)=>{
             axios.get('http://localhost:3030/users').then(res=>{
                var data = res.data.find((item:UserContracts)=>item.user_id===user.user_id)
                  if(data){
                          setCookie("user_id",user.user_id,{expires:new Date("2025-12-26")})
                          if(user.password===data.password){
                               navigate("/user-dashboard")
                          }else{
                            alert("Invalid Password")
                          }
                  }else{
                    alert("User not found")
                  }
            })
        },
        validationSchema:yup.object({
                     user_id:yup.string().required("Username Required"),
                     password:yup.string().required("Password Required")        
        })
    })
    return(
        <div className="container-fluid d-flex justify-content-center align-items-center" style={{height:"400px"}}>
           <form onSubmit={formik.handleSubmit} className="w-25 border border-2 p-2 rounded rounded-3">
               <div>
                <label className="fw-bold my-2">User ID</label>
                <div>
                    <input type="text" onChange={formik.handleChange} className="form-control" name="user_id" />
                </div>
                <div className="text-danger fw-bold">
                    <span>{formik.errors.user_id}</span>
                </div>
               </div>
                <div>
                <label className="fw-bold my-2">Password</label>
                <div>
                    <input type="text" onChange={formik.handleChange} className="form-control" name="password" />
                </div>
                <div className="text-danger fw-bold">
                    <span>{formik.errors.password}</span>
                </div>
               </div>

               <div className="mt-3">
                   <button type="submit" className=" btn btn-primary w-100"><label className="fw-bold ">Login</label></button>
               </div>
               <div className="text-center my-2">
                  <Link to="/user-register"><label className="fw-bold text-primary ">New User</label></Link>
               </div>
           </form>
        </div>
    )
}