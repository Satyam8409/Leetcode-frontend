import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import axiosClient from '../utils/axiosClien';
import { useNavigate } from 'react-router';
import { problemSchema } from '../schemas/ProblemSchema';
import ProblemDetails from '../components/admin/ProblemDetails';
import TestCases from '../components/admin/TestCases';
import CodeTemplates from '../components/admin/CodeTemplates';
import { problemLanguages } from '../constants/ProblemFormOptions';

export default function CreateProblem(){
    const navigate = useNavigate();

    const {register, handleSubmit, control, formState:{errors,isSubmitting}}=useForm({
        resolver:zodResolver(problemSchema),
        defaultValues: {
            startCode: problemLanguages.map((language)=>({language, initialCode: ''})),
            referenceSolution: problemLanguages.map((language)=>({language, completeCode: ''}))
        }
    });
    
    const onSubmit=async(data)=>{
        try{
            await axiosClient.post('/problem/create', data);
            alert('Problem created successfully!');
            navigate('/');
        } 
        catch(error){
            const responseError = error.response?.data;
            const message = typeof responseError === 'string'
                ? responseError
                : responseError?.error || responseError?.message || error.message;
            const details = responseError?.details;
            const detailMessage = details
                ? [details.status, details.message, details.compileOutput, details.stderr]
                    .filter(Boolean)
                    .join(': ')
                : '';
            alert(`Error: ${message}${detailMessage ? ` - ${detailMessage}` : ''}`);
        }
    };

    return(
        <>
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Create New Problem</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                
                {/* Problem Details */}
                <ProblemDetails register={register} errors={errors} />
                  
                {/* Test Cases */}
                <TestCases register={register} control={control} errors={errors}/>
                
                {/* Code Templates */}
                <CodeTemplates register={register} errors={errors} />
                
                <button type="submit" className="btn btn-primary w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating Problem...' : 'Create Problem'}
                </button>
            </form>
        </div>
        
        </>
    )
}
  