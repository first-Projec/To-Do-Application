import { Link } from "react-router-dom";

 
 export function TodoHome(){
    return(
        
        <div className=" text-center mt-5 ">
            <Link to='/user-register' className="btn btn-warning">New User Login</Link>
            <Link to='/user-login' className="btn mx-3 btn-danger "> User Login</Link>
        </div>

    )
}