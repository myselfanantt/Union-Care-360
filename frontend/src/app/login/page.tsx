"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MessageSquareWarning, Lock, User, Loader2, ArrowRight, ShieldCheck, Zap, BarChart3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("alice@support.com");
  const [password, setPassword] = useState("password");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const url = isLogin ? "http://127.0.0.1:8000/auth/login" : "http://127.0.0.1:8000/auth/signup";
      const body = isLogin ? { email, password } : { email, password, name, role: "agent" };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || (isLogin ? "Login failed" : "Signup failed"));
      
      if (isLogin) {
        localStorage.setItem("token", data.access_token);
        localStorage.setItem("role", data.role);
        router.push("/");
      } else {
        setIsLogin(true);
        setError("Account created! Please log in.");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex overflow-hidden font-sans selection:bg-blue-500/30">
      {/* Visual Side (Left) */}
      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex lg:w-3/5 relative bg-slate-900 overflow-hidden"
      >
        <div className="absolute inset-0 z-0 opacity-60">
          <Image 
            src="/login-bg.png" 
            alt="Professional Background"
            fill
            className="object-cover scale-110 active:scale-100 transition-transform duration-[20s]"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-950/40 to-transparent z-10"></div>
        
        <div className="relative z-20 w-full h-full flex flex-col justify-between p-16">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="p-2.5 bg-blue-600 rounded-xl shadow-xl shadow-blue-500/40">
              <MessageSquareWarning className="h-7 w-7 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">UnionCare 360</span>
          </motion.div>

          <div className="max-w-xl">
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-5xl font-extrabold text-white leading-tight mb-8"
            >
              Master the Art of <span className="text-blue-500">Customer Resolution</span> with AI.
            </motion.h2>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-lg text-slate-400 leading-relaxed mb-10"
            >
              Unified dashboard for managing multi-channel complaints, powered by next-gen sentiment analysis and AI-driven draft responses.
            </motion.p>
            
            <div className="grid grid-cols-2 gap-8">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="flex items-start gap-3">
                <div className="mt-1 p-1 bg-blue-500/10 rounded-md"><ShieldCheck className="h-5 w-5 text-blue-500" /></div>
                <div>
                  <h4 className="text-white font-semibold">Enterprise Security</h4>
                  <p className="text-sm text-slate-500">Bank-grade data protection</p>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="flex items-start gap-3">
                <div className="mt-1 p-1 bg-blue-500/10 rounded-md"><Zap className="h-5 w-5 text-blue-500" /></div>
                <div>
                  <h4 className="text-white font-semibold">Real-time Insights</h4>
                  <p className="text-sm text-slate-500">Instant sentiment analysis</p>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="flex items-center gap-4 text-slate-500 text-sm"
          >
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600"></div>
                </div>
              ))}
            </div>
            <span>Trusted by 500+ service teams worldwide</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Form Side (Right) */}
      <div className="w-full lg:w-2/5 flex flex-col justify-center bg-white p-8 sm:p-12 lg:p-20 relative">
        <div className="absolute top-8 right-8 lg:hidden">
          <div className="flex items-center gap-2">
             <MessageSquareWarning className="h-6 w-6 text-blue-600" />
             <span className="font-bold text-slate-900">UnionCare 360</span>
          </div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-sm mx-auto"
        >
          <motion.div variants={itemVariants} className="mb-10">
            <h1 className="text-3xl font-bold text-slate-900 mb-3">
              {isLogin ? "Welcome back" : "Get started"}
            </h1>
            <p className="text-slate-500">
              {isLogin ? "Sign in to access your AI supervisor panel" : "Create your account and start resolving faster"}
            </p>
          </motion.div>

          {error && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              className={`p-4 rounded-xl mb-8 text-sm flex items-center gap-3 ${error.includes("created") ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"}`}
            >
              <div className={`w-1.5 h-1.5 rounded-full ${error.includes("created") ? "bg-green-500" : "bg-red-500"}`}></div>
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-1.5"
                >
                  <label className="text-sm font-semibold text-slate-700">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                    <input 
                      type="text" 
                      value={name} 
                      onChange={e => setName(e.target.value)} 
                      required 
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400" 
                      placeholder="Enter your name" 
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <motion.div variants={itemVariants} className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">Email Address</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  required 
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400" 
                  placeholder="name@company.com" 
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-slate-700">Password</label>
                {isLogin && <button type="button" className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors">Forgot password?</button>}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                <input 
                  type="password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  required 
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400" 
                  placeholder="••••••••" 
                />
              </div>
            </motion.div>

            <motion.button 
              variants={itemVariants}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              disabled={loading} 
              type="submit" 
              className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all shadow-lg shadow-slate-900/10 disabled:opacity-70 flex items-center justify-center gap-2 mt-8 group"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                <>
                  {isLogin ? "Sign into Dashboard" : "Create Enterprise Account"}
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </motion.button>
          </form>

          <motion.p variants={itemVariants} className="mt-8 text-center text-sm text-slate-500">
            {isLogin ? "New to UnionCare 360?" : "Already have an account?"}
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="ml-1.5 text-blue-600 hover:text-blue-700 font-bold focus:outline-none transition-colors"
            >
              {isLogin ? "Create account" : "Sign in"}
            </button>
          </motion.p>
        </motion.div>

        {/* Footer branding */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 text-xs whitespace-nowrap">
          &copy; 2026 UnionCare 360. All rights reserved.
        </div>
      </div>
    </div>
  );
}
