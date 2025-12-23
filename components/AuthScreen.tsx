import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Mail, Lock, User, Check, X, ArrowLeft } from 'lucide-react';
import { AuthUser } from '../types';

interface Props {
  onLogin: (user: AuthUser) => void;
}

type AuthMode = 'login' | 'signup' | 'forgot';

const REMEMBERED_KEY = 'wicon_remembered_creds';

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

const MicrosoftIcon = () => (
  <svg viewBox="0 0 23 23" width="20" height="20">
    <path fill="#f3f3f3" d="M0 0h23v23H0z" />
    <path fill="#f35325" d="M1 1h10v10H1z" />
    <path fill="#81bc06" d="M12 1h10v10H12z" />
    <path fill="#05a6f0" d="M1 12h10v10H1z" />
    <path fill="#ffba08" d="M12 12h10v10H12z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="#1877F2">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const AuthScreen: React.FC<Props> = ({ onLogin }) => {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Load remembered credentials on mount
  useEffect(() => {
    const saved = localStorage.getItem(REMEMBERED_KEY);
    if (saved) {
      try {
        const { email: savedEmail, password: savedPassword } = JSON.parse(saved);
        setEmail(savedEmail);
        setPassword(savedPassword);
        setRememberMe(true);
      } catch (e) {
        localStorage.removeItem(REMEMBERED_KEY);
      }
    }
  }, []);

  // Password Validation State
  const validation = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*]/.test(password),
  };

  const isPasswordValid = Object.values(validation).every(Boolean);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setIsLoading(true);

    // Simulate API Delay
    await new Promise(r => setTimeout(r, 800));

    try {
      const users = JSON.parse(localStorage.getItem('wicon_users') || '[]');

      if (authMode === 'login') {
        const user = users.find((u: any) => u.email === email && u.password === password);
        if (!user) throw new Error("Incorrect password or account not found.");
        
        // Handle Remember Me
        if (rememberMe) {
          localStorage.setItem(REMEMBERED_KEY, JSON.stringify({ email, password }));
        } else {
          localStorage.removeItem(REMEMBERED_KEY);
        }

        onLogin({ id: user.id, email: user.email, name: user.name });
      } else if (authMode === 'signup') {
        if (!isPasswordValid) throw new Error("Password does not meet requirements.");
        if (users.some((u: any) => u.email === email)) throw new Error("This email is already registered.");
        
        const newUser = { id: crypto.randomUUID(), email, password, name };
        localStorage.setItem('wicon_users', JSON.stringify([...users, newUser]));
        
        // Handle Remember Me for new signups too
        if (rememberMe) {
          localStorage.setItem(REMEMBERED_KEY, JSON.stringify({ email, password }));
        }

        onLogin({ id: newUser.id, email: newUser.email, name: newUser.name });
      } else if (authMode === 'forgot') {
        const userExists = users.some((u: any) => u.email === email);
        if (userExists) {
          // Simulate sending email
          setSuccessMsg("Reset link sent! Please check your email inbox.");
          setTimeout(() => setAuthMode('login'), 3000);
        } else {
          throw new Error("No account found with this email address.");
        }
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = (mode: AuthMode) => {
    setAuthMode(mode);
    setError('');
    setSuccessMsg('');
  };

  return (
    <div className="min-h-screen bg-[#fcfcfc] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white border border-zinc-200 rounded-3xl shadow-2xl p-10 space-y-8 animate-in fade-in zoom-in-95 duration-500">
        
        {/* Logo Section - Matches Brand Image */}
        <div className="text-center space-y-2 flex flex-col items-center">
          <div className="flex flex-col items-center">
            <span className="logo-font text-6xl text-zinc-900 -mb-5 transform -rotate-2">Wicon</span>
            <svg viewBox="0 0 100 20" className="w-28 h-5 text-zinc-300">
              <path d="M5,15 Q50,22 95,10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mt-6">
            {authMode === 'login' && 'Performance Planner'}
            {authMode === 'signup' && 'Create Professional Identity'}
            {authMode === 'forgot' && 'Account Recovery'}
          </h2>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-3 animate-in slide-in-from-top-2">
            <X size={16} /> {error}
          </div>
        )}

        {successMsg && (
          <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-3 animate-in slide-in-from-top-2">
            <Check size={16} /> {successMsg}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-5">
          {authMode === 'signup' && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                required
                type="text"
                placeholder="Full Name"
                className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:bg-white focus:border-black transition-all text-sm font-medium"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <input 
              required
              type="email"
              placeholder="Email Address"
              className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:bg-white focus:border-black transition-all text-sm font-medium"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          {authMode !== 'forgot' && (
            <>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                <input 
                  required
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full bg-zinc-50 border border-zinc-100 rounded-2xl py-4 pl-12 pr-12 outline-none focus:bg-white focus:border-black transition-all text-sm font-medium"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <div className="flex items-center justify-between px-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${rememberMe ? 'bg-black border-black' : 'bg-white border-zinc-300 group-hover:border-black'}`}>
                    {rememberMe && <Check size={10} className="text-white" strokeWidth={4} />}
                  </div>
                  <input 
                    type="checkbox" 
                    className="hidden" 
                    checked={rememberMe} 
                    onChange={e => setRememberMe(e.target.checked)} 
                  />
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-black transition-colors">Remember Me</span>
                </label>

                {authMode === 'login' && (
                  <button 
                    type="button"
                    onClick={() => toggleMode('forgot')}
                    className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-black transition-colors"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
            </>
          )}

          {/* Real-time Password Validation */}
          {authMode === 'signup' && (
            <div className="grid grid-cols-2 gap-2 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
              <ValidationItem label="8+ Characters" met={validation.length} />
              <ValidationItem label="Uppercase" met={validation.upper} />
              <ValidationItem label="Lowercase" met={validation.lower} />
              <ValidationItem label="Number" met={validation.number} />
              <ValidationItem label="Special Character" met={validation.special} />
            </div>
          )}

          <button 
            disabled={isLoading || (authMode === 'signup' && !isPasswordValid)}
            type="submit"
            className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-zinc-800 disabled:bg-zinc-200 disabled:cursor-not-allowed transition-all shadow-xl shadow-black/5 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              authMode === 'login' ? 'Sign In' : authMode === 'signup' ? 'Create Account' : 'Send Reset Link'
            )}
          </button>
        </form>

        {authMode !== 'forgot' && (
          <>
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-100"></div></div>
              <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest text-zinc-400">
                <span className="bg-white px-4">Or continue with</span>
              </div>
            </div>

            {/* Social Logins with Branded Icons */}
            <div className="grid grid-cols-3 gap-4">
              <SocialBtn icon={<GoogleIcon />} label="Google" />
              <SocialBtn icon={<MicrosoftIcon />} label="Microsoft" />
              <SocialBtn icon={<FacebookIcon />} label="Facebook" />
            </div>
          </>
        )}

        <div className="text-center pt-4">
          {authMode === 'forgot' ? (
            <button 
              onClick={() => toggleMode('login')}
              className="flex items-center justify-center gap-2 mx-auto text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-black transition-colors"
            >
              <ArrowLeft size={14} /> Back to Login
            </button>
          ) : (
            <button 
              onClick={() => { toggleMode(authMode === 'login' ? 'signup' : 'login'); }}
              className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-black transition-colors"
            >
              {authMode === 'login' ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const ValidationItem = ({ label, met }: { label: string; met: boolean }) => (
  <div className={`flex items-center gap-2 text-[9px] font-bold uppercase tracking-tight ${met ? 'text-emerald-600' : 'text-zinc-400'}`}>
    {met ? <Check size={10} /> : <X size={10} />}
    {label}
  </div>
);

const SocialBtn = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <button 
    type="button" 
    title={label}
    className="flex items-center justify-center py-3 border border-zinc-100 rounded-xl hover:bg-zinc-50 hover:border-zinc-300 transition-all text-zinc-600 shadow-sm"
  >
    {icon}
  </button>
);

export default AuthScreen;