import { NavLink, useLocation } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../authSlice';

const Navbar=({showBackButton=false})=>{
    const dispatch=useDispatch();
    const {user}=useSelector((state)=>state.auth);
    const {pathname, hash}=useLocation();

    const isHomeActive=pathname === '/' && hash !== '#problems';
    const isProblemsActive=pathname.startsWith('/problem/') || hash === '#problems';

    const userName=user?.firstName || 'User';

    const navClass=(active)=>`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
        active
        ? 'bg-violet-600/25 text-violet-300'
        : 'text-slate-300 hover:bg-white/5 hover:text-white'
    }`;

    const handleLogout=()=>{
        dispatch(logoutUser());
    };

    return(
        <nav className="navbar sticky top-0 z-50 min-h-[68px] shrink-0 border-b border-white/10 bg-[#0B1020]/95 px-4 shadow-lg backdrop-blur-xl sm:px-8">

            <div className="flex-1">
                <NavLink to="/" className="text-2xl font-bold tracking-tight text-white">
                    <span className="text-violet-400">Code</span>Sphere
                </NavLink>
            </div>

            <div className="flex items-center gap-2">
                <NavLink to="/" className={navClass(isHomeActive)}>
                    Home
                </NavLink>

                <NavLink to="/#problems" className={navClass(isProblemsActive)}>
                    Problems
                </NavLink>

                <button disabled className="cursor-not-allowed rounded-xl px-4 py-2 text-sm font-medium text-slate-500">
                    Dashboard
                </button>
            </div>

            <div className="flex flex-1 justify-end items-center gap-3">

                {showBackButton && (
                    <NavLink to="/#problems" className="btn btn-ghost btn-sm border border-slate-600 text-slate-200 hover:border-violet-400 hover:bg-violet-500/10">
                        ← Back to Problems
                    </NavLink>
                )}

                <div className="dropdown dropdown-end">
                    <button tabIndex={0} className="btn btn-ghost h-auto min-h-0 gap-2 rounded-xl px-2 py-1.5 text-slate-200 hover:bg-white/5 sm:px-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-base font-semibold text-white">
                            {userName.charAt(0).toUpperCase()}
                        </span>
                        <span className="hidden text-sm font-medium sm:block">
                            {userName}
                        </span>
                    </button>

                    <ul tabIndex={0} className="menu dropdown-content z-[100] mt-3 w-48 rounded-xl border border-white/10 bg-[#171E32] p-2 text-slate-200 shadow-xl">
                        {user?.role === 'admin' && (
                            <li>
                                <NavLink to="/admin">Admin Panel</NavLink>
                            </li>
                        )}
                        <li>
                            <button onClick={handleLogout} className="hover:!bg-red-500/10 hover:!text-red-400">
                                Logout
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;