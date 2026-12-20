import SubmissionHistory from '../SubmissionHistory';

const ProblemSubmissions=({problemId})=>{
    return(
        <div>
            <h2 className="text-lg font-bold mb-3 text-white">My Submissions</h2>

            <div className="text-slate-300">
                <SubmissionHistory problemId={problemId}></SubmissionHistory>
            </div>
        </div>
    )
}

export default ProblemSubmissions;