import axios from "axios"
import { useFormik } from "formik"
import { Link, useNavigate } from "react-router-dom"
import * as yup from "yup"
import type { UserContracts } from "../contracts/user-contracts"

export function UserRegister(){

    let navigate = useNavigate()
    const formik = useFormik({
        initialValues:{
            user_id:'',
            user_name:'',
            password:'',
            email:''
        },
        onSubmit:(user:UserContracts)=>{
           axios.post('http://localhost:3030/user-register',user).then(()=>{
            console.log("Registered");
            alert("User Registered Successfully");
             navigate('/user-login');
            
           })
        },
        validationSchema:yup.object({
            user_id:yup.string().required("User ID Required").min(4,"User Id to short").max(15,"user Id not be above 15 characters"),
            user_name:yup.string().required("User Name Required ").min(4,"User name to short").max(15,"Username is not above 15 characters"),
            password:yup.string().required("Password Required").matches(/(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#$%&*][A-Za-z0-9@#$%&*]{8,15})/,"Ivalid Password match one upper,Special,number required"),
            email:yup.string().required("Email Required")
        })
    });
    
    return(
       <div className="container-fluid d-flex justify-content-center align-items-center " style={{height:"500px"}}>
           <form onSubmit={formik.handleSubmit} className="w-25 p-2 text-white border border-2 rounded rounded-3">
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
                <label className="fw-bold my-2">Username</label>
                <div>
                    <input type="text" onChange={formik.handleChange} className="form-control" name="user_name" />
                </div>
                <div className="text-danger fw-bold">
                    <span>{formik.errors.user_name}</span>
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

            <div>
                <label className="fw-bold my-2">Email</label>
                <div>
                    <input type="text" onChange={formik.handleChange} className="form-control" name="email" />
                </div>
                <div className="text-danger fw-bold">
                    <span>{formik.errors.email}</span>
                </div>
            </div>

            <div className="mt-3">
                 <button type="submit" className="btn btn-primary w-100" ><label className="fw-bold">Register</label></button>
            </div>
            <div className="text-center">
                  <Link to="/"><label className="fw-bold">Home Page</label></Link>
            </div>
           </form>
       </div>
    )
}