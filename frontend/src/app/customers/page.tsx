"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { format } from "date-fns";
import { Search, UserPlus, Mail, MapPin, Loader2, MoreVertical } from "lucide-react";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/customers", {
      headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then(data => {
        setCustomers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error:", err);
        setLoading(false);
      });
  }, []);

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.customer_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />
      
      <main className="flex-1 ml-64 p-8">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Customers</h1>
            <p className="text-slate-500 mt-1">View and manage your customer database.</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-all shadow-md">
            <UserPlus className="h-4 w-4" />
            Add Customer
          </button>
        </header>

        <div className="glass bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/30 flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search customers..." 
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {loading ? (
              <div className="col-span-full py-12 text-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500 mx-auto" />
              </div>
            ) : filteredCustomers.length === 0 ? (
              <div className="col-span-full py-12 text-center text-slate-500">
                No customers found.
              </div>
            ) : (
              filteredCustomers.map((c) => (
                <div key={c.id} className="p-6 bg-white border border-slate-200 rounded-2xl hover:shadow-md transition-all group relative">
                  <button className="absolute top-4 right-4 p-1 hover:bg-slate-100 rounded-full transition-colors">
                    <MoreVertical className="h-4 w-4 text-slate-400" />
                  </button>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold text-lg">
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{c.name}</h3>
                      <p className="text-xs text-slate-500">{c.customer_id}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Mail className="h-4 w-4 text-slate-400" />
                      {c.email}
                    </div>
                    {c.location && (
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        {c.location}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${
                      c.segment === 'premium' ? 'bg-amber-100 text-amber-700' : 
                      c.segment === 'enterprise' ? 'bg-purple-100 text-purple-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {c.segment}
                    </span>
                    <span className="text-xs text-slate-400">
                      Added {format(new Date(c.created_at), "MMM yyyy")}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
