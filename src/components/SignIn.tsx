import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { ShoppingBag } from 'lucide-react';

export default function SignIn() {
  const { signInWithGoogle } = useAuth();

  return (
    <div className="min-h-screen bg-bg-page flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-[4px] shadow-sm border border-border-theme max-w-sm w-full text-center">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-[#fff8f5] rounded-full flex items-center justify-center border border-[#ffebeb]">
            <ShoppingBag className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-text-main mb-2 tracking-tight">Welcome to KenMall</h1>
        <p className="text-text-muted text-sm mb-8">Please sign in to access Kenya's leading online shopping mall.</p>
        
        <button
          onClick={signInWithGoogle}
          className="w-full flex items-center justify-center gap-3 bg-white border border-border-theme hover:bg-gray-50 text-text-main py-2.5 px-4 rounded-[4px] font-bold text-sm transition-all shadow-sm"
        >
          <img 
            src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
            alt="Google" 
            className="w-5 h-5"
          />
          Sign in with Google
        </button>
        
        <div className="mt-8 pt-6 border-t border-border-theme">
          <p className="text-[10px] text-text-muted uppercase tracking-widest font-bold font-mono">
            Secure Authentication via Firebase
          </p>
        </div>
      </div>
    </div>
  );
}
