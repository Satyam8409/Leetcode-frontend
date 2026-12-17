import { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router'; 
import { useDispatch, useSelector } from 'react-redux';
import axiosClient from '../utils/axiosClien';
import { logoutUser } from '../authSlice';

export default function Homepage(){
    const [problems, setProblems] = useState([]);
    const [solvedProblems, setSolvedProblems] = useState([]);
    const [filters, setFilters] = useState({difficulty: 'all',tag: 'all',status: 'all' });

    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const navigate=useNavigate();

    useEffect(()=>{
        const fetchProblems=async()=>{
            try{
                const {data}=await axiosClient.get('/problem/getAllProblem');
                setProblems(data);
            } 
            catch(error){
                console.error('Error fetching problems:', error);
            }
        };

        const fetchSolvedProblems=async()=>{
            try{
                const {data}=await axiosClient.get('/problem/problemSolvedByUser');
                setSolvedProblems(data);
            } 
            catch(error){
                console.error('Error fetching solved problems:', error);
            }
        };
    
        fetchProblems();
        if(user)
            fetchSolvedProblems();
    }, [user]);
    
    //logout functionality achieved
    const handleLogout=()=>{
        dispatch(logoutUser());
        setSolvedProblems([]); // empty solved problems on logout
    };

    //filter problem 
    const filteredProblems=problems.filter((problem)=>{
        const difficultyMatch=filters.difficulty === 'all' || problem.difficulty === filters.difficulty;
        const tagMatch=filters.tag==='all' || problem.tags === filters.tag;
        const statusMatch = filters.status === 'all' || solvedProblems.some((sp)=>sp._id===problem._id);

        return difficultyMatch && tagMatch && statusMatch;
    });


    return(
        <> 
        <div className="min-h-screen bg-[#0B1020] text-white">

            {/* Navigation Bar */}
            <nav className="navbar border-b border-white/10 bg-[#0B1020]/90 px-6 shadow-lg backdrop-blur-xl">
                <div className="flex-1">
                    <NavLink to="/" className="btn btn-ghost text-2xl font-bold tracking-tight text-white hover:bg-white/5">
                        <span className="text-violet-400">Code</span>Sphere
                    </NavLink>
                </div>

                {/* admin button */}            
                {/* logout functionality */}
                <div className="flex-none gap-4">
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} className="btn btn-ghost rounded-xl text-slate-200 hover:bg-white/10">
                            {user.firstName?user.firstName:'default'}
                        </div>
                            <ul className="mt-3 p-2 shadow menu menu-sm dropdown-content bg-[#171E32] text-slate-200 rounded-box w-52 border border-white/10">
                                <li>
                                    <button onClick={handleLogout} className="hover:!bg-violet-500/20 hover:!text-violet-300">
                                        Logout
                                    </button>
                                </li>
                                {user?.role=='admin'&&(
                                    <>
                                        <li className="my-1 border-t border-white/15"></li>
                                        <li>
                                            <NavLink to='/admin' className="hover:!bg-violet-500/20 hover:!text-violet-300">Admin</NavLink>
                                        </li>
                                    </>
                                )}
                            </ul>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
                    
                <div className="mb-8">
                    <h1 className="mb-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Problems
                    </h1>
                    <p className="text-sm text-slate-400 sm:text-base">
                        Find, practice and solve coding problems to improve your skills.
                    </p>
                </div>

                    {/*Filters*/}
                <div className="mb-10 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#171E32] to-[#111827] p-4 shadow-xl shadow-violet-950/20 sm:p-5">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {/* New Status Filter */}
                        <select className="select select-bordered w-full border-[#39425D] bg-[#202840] text-slate-100 focus:border-violet-400 focus:outline-none" value={filters.status} onChange={(e) => setFilters({...filters, status: e.target.value})}>
                            <option value="all">All Problems</option>
                            <option value="solved">Solved Problems</option>
                        </select>
                        {/* difficulty */}
                        <select className="select select-bordered w-full border-[#39425D] bg-[#202840] text-slate-100 focus:border-violet-400 focus:outline-none" value={filters.difficulty} onChange={(e) => setFilters({...filters, difficulty: e.target.value})}>
                            <option value="all">All Difficulties</option>
                            <option value="easy">Easy</option>
                            <option value="medium">Medium</option>
                            <option value="hard">Hard</option>
                        </select>
                        {/* tags */}
                        <select className="select select-bordered w-full border-[#39425D] bg-[#202840] text-slate-100 focus:border-violet-400 focus:outline-none" value={filters.tag} onChange={(e) => setFilters({...filters, tag: e.target.value})}>
                            <option value="all">All Tags</option>
                            <option value="array">Array</option>
                            <option value="linkedList">Linked List</option>
                            <option value="graph">Graph</option>
                            <option value="dp">DP</option>
                        </select>
                    </div>
                </div>
    
                    {/*Problems List*/}
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        Coding Challenges
                    </h2>
                    <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-300">
                        {filteredProblems.length} Problems
                    </span>
                </div>

                <div className="grid gap-5">
                    {filteredProblems.map(problem=>(
                        <div key={problem._id} className="card rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#171E32] to-[#111827] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/70 hover:shadow-xl hover:shadow-violet-950/30">
                            <div className="card-body p-5 sm:p-6">
                                <div className="flex items-center justify-between gap-4">
                                    <h2 className="card-title min-w-0 text-lg font-semibold text-slate-100 sm:text-xl">
                                        <NavLink to={`/problem/${problem._id}`} className="transition-colors duration-200 hover:text-violet-400">
                                            {problem.title}
                                        </NavLink>
                                    </h2>
                                    {solvedProblems.some(sp => sp._id === problem._id) && (
                                        <div className="badge badge-success shrink-0 gap-2 border border-emerald-400/40 px-3 py-3 font-medium">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                            Solved
                                        </div>
                                    )}
                                </div>
                    
                                <div className="mt-2 flex flex-wrap gap-2">
                                    <div className={`badge ${getDifficultyBadgeColor(problem.difficulty)} px-3 py-3 font-medium`}>
                                        {problem.difficulty}
                                    </div>
                                    <div className="badge badge-info border border-sky-400/30 px-3 py-3 font-medium">
                                        {problem.tags}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>  
        </>
    )
}


const getDifficultyBadgeColor = (difficulty) => {
  switch (difficulty.toLowerCase()) {
    case 'easy': return 'badge-success';
    case 'medium': return 'badge-warning';
    case 'hard': return 'badge-error';
    default: return 'badge-neutral';
  }
};
