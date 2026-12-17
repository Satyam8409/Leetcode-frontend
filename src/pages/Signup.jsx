import {useForm} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'; 
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../authSlice';
import { useNavigate,Navigate, NavLink } from 'react-router';
import { useEffect, useState } from 'react';

/*SchemaValidation using zod*/
const signupSchema = z.object({
  firstName: z.string().min(3, "Minimum character should be 3").max(20,'atmost character should be 20'),
  emailId: z.string().email("Invalid Email"),
  password: z.string()
    .min(8, "Password is to weak")
    .max(57,'atmost character should be 57')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/, "Password must include at least one uppercase letter, one lowercase letter, and one special character")
});


function Signup() {
  const {register,handleSubmit,formState: { errors },} = useForm({ resolver: zodResolver(signupSchema) });
  const [showPassword,setShowPassword]=useState(false);
  const dispatch =useDispatch()
  const navigate=useNavigate()
  const {isAuthenticated, loading, error}=useSelector((state)=>state.auth)
 
  useEffect(()=>{
    if(isAuthenticated){
      navigate('/')
    }
  },[isAuthenticated,navigate])

  const onSubmit = (data) => {
    console.log(data);
    dispatch(registerUser(data)) 
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#080B16] bg-[radial-gradient(ellipse_at_top_left,rgba(124,58,237,0.22),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(79,70,229,0.2),transparent_45%)] text-white">
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="card w-96 max-w-full bg-slate-900/60 backdrop-blur-2xl border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.5)] rounded-3xl relative z-10">
        <div className="card-body p-8">

          <h2 className="card-title justify-center text-3xl font-bold tracking-tight text-white">Create Account</h2>
          <p className="text-center text-sm text-slate-400 mt-1 mb-5">Start your coding journey with us</p>

          <form onSubmit={handleSubmit(onSubmit)}>

            {/* Existing form fields */}
            <div className="form-control">
              <label className="label mb-1"><span className="label-text text-slate-300 font-medium">First Name</span></label>
              <input className={`input w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-xl focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20 ${errors.firstName && 'input-error border-red-500'}`} type="text" placeholder="John"  {...register('firstName')}/>
              {errors.firstName && (<span className="text-error text-xs mt-2">{errors.firstName.message}</span>)}
            </div>

            <div className="form-control mt-4">
              <label className="label mb-1"><span className="label-text text-slate-300 font-medium">Email</span></label>
              <input className={`input w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-xl focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20 ${errors.emailId && 'input-error border-red-500'}`} type="email" placeholder="john@example.com" {...register('emailId')}/>
              {errors.emailId && (<span className="text-error text-xs mt-2">{errors.emailId.message}</span>)}
            </div>

            {/* password field */}
              <div className="form-control mt-4">
                <label className="label mb-1"><span className="label-text text-slate-300 font-medium">Password</span></label>
                
                <div className="relative">
                    <input type={showPassword ? "text" : "password"} placeholder="••••••••" className={`input w-full bg-white/5 border border-white/10 text-white placeholder:text-slate-500 rounded-xl pr-14 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20 ${errors.password && 'input-error border-red-500'}`}  {...register('password')}/>
                    <button type='button' onClick={()=>setShowPassword(!showPassword)} className="absolute top-1/2 -translate-y-1/2 right-4 text-slate-400 hover:text-violet-300 transition-colors" >
                      {showPassword ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                        </svg>
                        ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        )}
                    </button>
                </div>
                {errors.password && (<span className="text-error text-xs mt-2">{errors.password.message}</span>)}
            </div>

            {/* submit button field -->yahi pe loading kaam aayega */} 
            <div className="form-control mt-6 flex justify-center">
              <button type="submit" disabled={loading} className={`btn w-full h-12 min-h-12 rounded-xl border-0 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold shadow-lg shadow-violet-900/30 hover:from-violet-500 hover:to-indigo-500 hover:shadow-violet-500/20 transition-all duration-300 ${loading?'loading':''}`}>Sign Up</button>
            </div>

            {/* link to go on logiin page */}
            <div className="text-center mt-6 pt-5 border-t border-white/10">
              <span className="text-sm text-slate-400">Already have an account?{' '}
                <NavLink to="/login" className="font-semibold text-violet-300 hover:text-violet-200 transition-colors">
                  Login
                </NavLink>
              </span>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
