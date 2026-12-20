import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Homepage from "./pages/HomePage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { checkAuth } from "./authSlice";
import {useDispatch,useSelector} from 'react-redux';
import { useEffect } from "react";
import ProblemPage from "./pages/ProblemPage";
import Admin from "./pages/Admin";
import AdminPanel from "./components/AdminPanel";
import AdminDelete from './components/AdminDelete';

function App(){
    const {isAuthenticated, authChecking, user}= useSelector((state)=>state.auth);
    const dispatch=useDispatch();
    
    useEffect(()=>{
        dispatch(checkAuth());
    },[dispatch])

    return(
        <>
            <Routes>
                <Route path="/" element={authChecking?<div className="min-h-screen flex justify-center items-center"><span className="loading loading-spinner loading-lg"></span></div>:isAuthenticated?<Homepage></Homepage>:<Navigate to="/signup" replace></Navigate>}></Route>
                <Route path="/login" element={!authChecking && isAuthenticated?<Navigate to="/" replace></Navigate>:<Login></Login>}></Route>
                <Route path="/signup" element={!authChecking && isAuthenticated?<Navigate to="/" replace></Navigate>:<Signup></Signup>}></Route>
                <Route path="/admin" element={authChecking?<div className="min-h-screen flex justify-center items-center"><span className="loading loading-spinner loading-lg"></span></div>:isAuthenticated && user?.role==='admin' ? <Admin></Admin> : <Navigate to='/' replace></Navigate>}></Route>
                <Route path="/admin/create" element={authChecking?<div className="min-h-screen flex justify-center items-center"><span className="loading loading-spinner loading-lg"></span></div>:isAuthenticated && user?.role==='admin'? <AdminPanel></AdminPanel> :<Navigate to='/' replace></Navigate>}></Route>
                <Route path="/admin/delete" element={authChecking?<div className="min-h-screen flex justify-center items-center"><span className="loading loading-spinner loading-lg"></span></div>:isAuthenticated && user?.role==='admin'? <AdminDelete></AdminDelete> : <Navigate to='/' replace></Navigate>}></Route>
                <Route path="/problem/:problemId" element={<ProblemPage></ProblemPage>}></Route>
            </Routes>
        </>
    )
}

export default App;