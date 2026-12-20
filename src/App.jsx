import { Routes, Route, Navigate } from "react-router";
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from "react";

import ProblemsPage from "./pages/ProblemsPage";
import ProblemWorkspacePage from "./pages/ProblemWorkspacePage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Admin from "./pages/Admin";
import CreateProblem from "./pages/CreateProblem";
import DeleteProblem from "./pages/DeleteProblem";

import {checkAuth} from "./authSlice";

function App(){
    const {isAuthenticated, authChecking, user}= useSelector((state)=>state.auth);
    const dispatch=useDispatch();

    useEffect(()=>{
        dispatch(checkAuth());
    },[dispatch])

    return(
        <>
            <Routes>
                <Route path="/" element={authChecking?<div className="min-h-screen flex justify-center items-center"><span className="loading loading-spinner loading-lg"></span></div>:isAuthenticated?<ProblemsPage></ProblemsPage>:<Navigate to="/signup" replace></Navigate>}></Route>
                <Route path="/login" element={!authChecking && isAuthenticated?<Navigate to="/" replace></Navigate>:<Login></Login>}></Route>
                <Route path="/signup" element={!authChecking && isAuthenticated?<Navigate to="/" replace></Navigate>:<Signup></Signup>}></Route>
                <Route path="/admin" element={authChecking?<div className="min-h-screen flex justify-center items-center"><span className="loading loading-spinner loading-lg"></span></div>:isAuthenticated && user?.role==='admin' ? <Admin></Admin> : <Navigate to='/' replace></Navigate>}></Route>
                <Route path="/admin/create" element={authChecking?<div className="min-h-screen flex justify-center items-center"><span className="loading loading-spinner loading-lg"></span></div>:isAuthenticated && user?.role==='admin'? <CreateProblem></CreateProblem> :<Navigate to='/' replace></Navigate>}></Route>
                <Route path="/admin/delete" element={authChecking?<div className="min-h-screen flex justify-center items-center"><span className="loading loading-spinner loading-lg"></span></div>:isAuthenticated && user?.role==='admin'? <DeleteProblem></DeleteProblem> : <Navigate to='/' replace></Navigate>}></Route>
                <Route path="/problem/:problemId" element={<ProblemWorkspacePage></ProblemWorkspacePage>}></Route>
            </Routes>
        </>
    )
}

export default App;