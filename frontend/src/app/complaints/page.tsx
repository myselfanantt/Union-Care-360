"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { format } from "date-fns";
import { Search, Filter, MoreHorizontal, Loader2, Clock, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/complaints", {
      headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then(data => {
        setComplaints(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, []);

  const filteredComplaints = complaints.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.customer_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Complaints</h1>
            <p className="text-slate-500 mt-1">Manage and resolve customer issues.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all">
              <Filter className="h-4 w-4" />
              Filters
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-all shadow-md">
              New Complaint
            </button>
          </div>
        </header>

        <div className="glass bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/30 flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by title or customer ID..." 
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-slate-500 text-sm font-medium border-b border-slate-100">
                  <th className="py-4 px-6">Complaint</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6">Severity</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Created</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center">
                      <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto" />
                    </td>
                  </tr>
                ) : filteredComplaints.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-500">
                      No complaints found.
                    </td>
                  </tr>
                ) : (
                  filteredComplaints.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="py-4 px-6">
                        <div className="font-medium text-slate-900">{c.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{c.customer_id}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-1.5 text-sm capitalize">
                          {c.status === 'open' ? <Clock className="w-4 h-4 text-amber-500" /> : <CheckCircle2 className="w-4 h-4 text-green-500" />}
                          {c.status}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-sm">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          c.severity === 'critical' ? 'bg-red-100 text-red-700' :
                          c.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                          c.severity === 'medium' ? 'bg-blue-100 text-blue-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {c.severity.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-600 capitalize">
                        {c.category}
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-500">
                        {format(new Date(c.created_at), "MMM d, h:mm a")}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
                          <MoreHorizontal className="h-5 w-5 text-slate-400" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
