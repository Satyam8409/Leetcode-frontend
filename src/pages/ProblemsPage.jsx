import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { useSelector } from 'react-redux';
import axiosClient from '../utils/axiosClien';
import Navbar from '../components/Navbar';
import ProblemCard from '../components/problems/ProblemCard';
import ProblemFilters from '../components/problems/ProblemFilters';
import ProblemList from '../components/problems/ProblemList';
import ProblemHeader from '../components/problems/ProblemHeader';

export default function ProblemsPage(){
    const [problems, setProblems] = useState([]);
    const [solvedProblems, setSolvedProblems] = useState([]);
    const [filters, setFilters] = useState({difficulty: 'all',tag: 'all',status: 'all' });
    const {hash}=useLocation();

    const { user } = useSelector((state) => state.auth);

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

    useEffect(()=>{
        if(hash === '#problems'){
            document.getElementById('problems')?.scrollIntoView({
                behavior:'smooth',
                block:'start'
            });
        }
    },[hash]);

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
            <Navbar />

            {/* Main Content */}
            <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
                {/*Problem header */}
                <ProblemHeader />

                {/* Filters */}
                <ProblemFilters filters={filters} setFilters={setFilters} />

                {/* Problems List */}
                <ProblemList problems={filteredProblems} solvedProblems={solvedProblems} />
            </div>
        </div>  
        </>
    )
}