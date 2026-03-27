"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { format } from "date-fns";
import { AlertCircle, CheckCircle2, Clock, Activity, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/complaints", {
      headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => {
        if (!res.ok) {
           if (res.status === 401) localStorage.removeItem("token");
           throw new Error("Unauthorized");
        }
        return res.json();
      })
      .then(data => {
        setComplaints(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching complaints:", err);
        setLoading(false);
      });
  }, []);

  const kpis = {
    total: complaints.length,
    open: complaints.filter(c => c.status === "open").length,
    critical: complaints.filter(c => c.severity === "critical").length,
  };

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
            <p className="text-slate-500 mt-1">Overview of latest complaints and AI insights.</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-slate-600">System Online</span>
          </div>
        </header>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass p-6 rounded-2xl shadow-sm border border-slate-200/60 transition-all hover:shadow-md">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">Total Complaints</p>
                    <h3 className="text-3xl font-bold text-slate-900">{kpis.total}</h3>
                  </div>
                  <div className="p-3 bg-blue-100/50 rounded-xl">
                    <Activity className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </div>
              <div className="glass p-6 rounded-2xl shadow-sm border border-slate-200/60 transition-all hover:shadow-md">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">Open Issues</p>
                    <h3 className="text-3xl font-bold text-slate-900">{kpis.open}</h3>
                  </div>
                  <div className="p-3 bg-amber-100/50 rounded-xl">
                    <Clock className="h-6 w-6 text-amber-600" />
                  </div>
                </div>
              </div>
              <div className="glass p-6 rounded-2xl shadow-sm border border-red-200/60 transition-all hover:shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-400/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
                <div className="flex justify-between items-start relative z-10">
                  <div>
                    <p className="text-sm font-medium text-slate-500 mb-1">Critical Priority</p>
                    <h3 className="text-3xl font-bold text-red-600">{kpis.critical}</h3>
                  </div>
                  <div className="p-3 bg-red-100/50 rounded-xl">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Complaint List Table */}
            <div className="glass bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h2 className="text-xl font-semibold text-slate-800">Recent Complaints</h2>
                <button className="text-sm text-blue-600 font-medium hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50 text-slate-500 text-sm font-medium border-b border-slate-100">
                      <th className="py-4 px-6">ID & Title</th>
                      <th className="py-4 px-6">Channel</th>
                      <th className="py-4 px-6">Category</th>
                      <th className="py-4 px-6">Severity & Status</th>
                      <th className="py-4 px-6 text-right">Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {complaints.length === 0 ? (
                      <tr><td colSpan={5} className="py-8 text-center text-slate-500">No complaints found.</td></tr>
                    ) : (
                      complaints.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                          <td className="py-4 px-6">
                            <div className="font-medium text-slate-900 group-hover:text-blue-600 transition-colors">{c.title}</div>
                            <div className="text-xs text-slate-500 mt-1">ID: #{c.id} • {c.customer_id}</div>
                          </td>
                          <td className="py-4 px-6">
                            <span className="capitalize text-sm bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">{c.channel}</span>
                          </td>
                          <td className="py-4 px-6 text-sm text-slate-600 capitalize">{c.category}</td>
                          <td className="py-4 px-6">
                            <div className="flex flex-col gap-2 items-start">
                              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                                c.severity === 'critical' ? 'bg-red-100 text-red-700' :
                                c.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                                c.severity === 'medium' ? 'bg-blue-100 text-blue-700' :
                                'bg-green-100 text-green-700'
                              }`}>
                                {c.severity.toUpperCase()}
                              </span>
                              <div className="flex items-center gap-1.5 text-xs text-slate-500 capitalize">
                                {c.status === 'open' ? <Clock className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />}
                                {c.status}
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-right text-sm text-slate-500 whitespace-nowrap">
                            {format(new Date(c.created_at), "MMM d, h:mm a")}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
