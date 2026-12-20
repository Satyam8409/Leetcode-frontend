const AuthErrorMessage=({message})=>{
    if(!message)
        return null;

    return(
        <div role="alert" className="alert alert-error mb-4 border border-red-500/30 bg-red-500/10 text-sm text-red-300 shadow-none">
            <span>{message}</span>
        </div>
    )
}

export default AuthErrorMessage;