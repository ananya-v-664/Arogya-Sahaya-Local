import { useState, useEffect } from 'react';
import { 
  HeartPulse, 
  Pill, 
  Calendar, 
  User, 
  AlertTriangle, 
  Plus, 
  ChevronRight, 
  Info,
  CheckCircle2,
  Stethoscope
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { format } from 'date-fns';
import { cn } from './lib/utils';
import type { Pill as PillType, VitalLog, UserProfile, HealthCamp } from './types';
import { simplifyPrescription } from './lib/gemini';

export default function App() {
  const [activeTab, setActiveTab] = useState<'daily' | 'meds' | 'vitals' | 'camps' | 'profile'>('daily');
  const [pills, setPills] = useState<PillType[]>([
    { id: '1', name: 'Aspirin', dosage: '1 tablet', time: 'Morning', taken: false },
    { id: '2', name: 'Metformin', dosage: '500mg', time: 'Afternoon', taken: true },
    { id: '3', name: 'Atorvastatin', dosage: '20mg', time: 'Night', taken: false },
  ]);
  const [vitals] = useState<VitalLog[]>([
    { date: '2024-05-01', bp_systolic: 120, bp_diastolic: 80, heartRate: 72 },
    { date: '2024-05-02', bp_systolic: 125, bp_diastolic: 82, heartRate: 75 },
    { date: '2024-05-03', bp_systolic: 118, bp_diastolic: 78, heartRate: 70 },
    { date: '2024-05-04', bp_systolic: 122, bp_diastolic: 81, heartRate: 74 },
    { date: '2024-05-05', bp_systolic: 130, bp_diastolic: 85, heartRate: 78 },
    { date: '2024-05-06', bp_systolic: 128, bp_diastolic: 84, heartRate: 76 },
    { date: '2024-05-07', bp_systolic: 124, bp_diastolic: 80, heartRate: 73 },
  ]);
  const [profile] = useState<UserProfile>({
    name: "Suresh Rao",
    age: 68,
    conditions: ["Hypertension", "Type 2 Diabetes"]
  });
  const [camps] = useState<HealthCamp[]>([
    { id: '1', date: '2024-05-15', location: 'Village Community Hall', title: 'Free Cardiac Checkup' },
    { id: '2', date: '2024-05-22', location: 'Primary Health Center', title: 'ASHA Immunization Round' },
  ]);

  const [aiTip, setAiTip] = useState<string>("");
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    // Generate an AI tip on load
    const loadAiTip = async () => {
      setIsAiLoading(true);
      const tip = await simplifyPrescription("Follow a balanced lifestyle. Take medications on time. Avoid excessive salt and sugar. Keep your doctor updated with your logs.");
      setAiTip(tip || "Stay healthy and keep smiling!");
      setIsAiLoading(false);
    };
    loadAiTip();
  }, []);

  const togglePill = (id: string) => {
    setPills(pills.map(p => p.id === id ? { ...p, taken: !p.taken } : p));
  };

  const [showSOS, setShowSOS] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-[#1D1D1D] font-sans selection:bg-orange-200">
      {/* High-Contrast Header */}
      <header className="bg-white border-b-4 border-orange-500 p-6 sticky top-0 z-40 shadow-sm">
        <div className="max-w-xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tight text-orange-600">Arogya Sahaya</h1>
            <p className="text-lg font-medium opacity-70">Namaste, {profile.name}</p>
          </div>
          <button 
            onClick={() => setShowSOS(true)}
            className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center shadow-xl hover:bg-red-700 transition-all active:scale-95"
            id="sos-button"
            aria-label="Emergency SOS"
          >
            <AlertTriangle className="w-8 h-8" />
          </button>
        </div>
      </header>

      <main className="max-w-xl mx-auto p-4 pb-32">
        <AnimatePresence mode="wait">
          {activeTab === 'daily' && (
            <motion.div 
              key="daily"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-orange-100 border-2 border-orange-400 p-6 rounded-3xl shadow-inner">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-2xl shadow-sm text-orange-600 shrink-0">
                    <Info className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-orange-900 mb-2">Smart Health Tip</h2>
                    {isAiLoading ? (
                      <div className="h-20 flex items-center justify-center">
                        <div className="w-6 h-6 border-4 border-orange-400 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    ) : (
                      <p className="text-xl leading-relaxed text-orange-800">{aiTip}</p>
                    )}
                  </div>
                </div>
              </div>

              <section className="bg-white border-2 border-slate-200 rounded-3xl p-6 shadow-md">
                <h3 className="text-2xl font-black mb-4 flex items-center gap-2">
                  <CheckCircle2 className="text-green-600" /> Today's Checklist
                </h3>
                <div className="space-y-4">
                  {pills.filter(p => !p.taken).map(pill => (
                    <div 
                      key={pill.id} 
                      onClick={() => togglePill(pill.id)}
                      className="flex items-center gap-4 p-5 rounded-2xl border-2 border-slate-100 bg-slate-50 active:bg-slate-100 cursor-pointer shadow-sm transition-all"
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center border-2 border-slate-300 shrink-0",
                        pill.taken ? "bg-green-500 border-green-500 text-white" : "bg-white"
                      )}>
                        {pill.taken && <CheckCircle2 className="w-6 h-6" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-2xl font-bold">{pill.name}</p>
                        <p className="text-lg opacity-70">{pill.dosage} • {pill.time}</p>
                      </div>
                      <ChevronRight className="opacity-30" />
                    </div>
                  ))}
                  {pills.filter(p => !p.taken).length === 0 && (
                    <div className="text-center py-6">
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <p className="text-xl font-bold text-green-700">All medications taken!</p>
                      <p className="text-lg opacity-60">You are on the right track for health.</p>
                    </div>
                  )}
                </div>
              </section>

              <section className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 border-2 border-blue-200 p-6 rounded-3xl text-blue-900 shadow-sm">
                  <HeartPulse className="w-10 h-10 mb-3" />
                  <p className="text-xl font-bold opacity-70 leading-none mb-2">Latest BP</p>
                  <p className="text-4xl font-black">124/80</p>
                </div>
                <div className="bg-purple-50 border-2 border-purple-200 p-6 rounded-3xl text-purple-900 shadow-sm">
                  <Calendar className="w-10 h-10 mb-3" />
                  <p className="text-xl font-bold opacity-70 leading-none mb-2">Next Camp</p>
                  <p className="text-2xl font-black">May 15</p>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'meds' && (
            <motion.div 
              key="meds"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center mb-6 px-2">
                <h2 className="text-3xl font-black uppercase tracking-tight">Your Medicines</h2>
                <button className="bg-orange-500 text-white p-4 rounded-2xl shadow-lg active:scale-90 transition-transform">
                  <Plus className="w-8 h-8" />
                </button>
              </div>

              {['Morning', 'Afternoon', 'Night'].map(time => {
                const dayPills = pills.filter(p => p.time === time);
                if (dayPills.length === 0) return null;
                return (
                  <div key={time} className="space-y-3">
                    <h3 className="text-xl font-black uppercase text-slate-400 px-4 tracking-wider">{time}</h3>
                    <div className="space-y-3">
                      {dayPills.map(pill => (
                        <div 
                          key={pill.id} 
                          className={cn(
                            "bg-white border-2 p-6 rounded-3xl flex items-center justify-between transition-all shadow-sm active:scale-[0.98]",
                            pill.taken ? "border-green-500 bg-green-50/10 opacity-60" : "border-slate-200"
                          )}
                          onClick={() => togglePill(pill.id)}
                        >
                          <div className="flex items-center gap-4">
                            <div className={cn(
                              "w-12 h-12 rounded-full flex items-center justify-center shrink-0",
                              pill.taken ? "bg-green-500 text-white" : "bg-orange-100 text-orange-600"
                            )}>
                              <Pill className="w-6 h-6" />
                            </div>
                            <div>
                              <p className="text-2xl font-bold">{pill.name}</p>
                              <p className="text-lg font-medium opacity-60">{pill.dosage}</p>
                            </div>
                          </div>
                          <div className={cn(
                            "px-6 py-2 rounded-xl text-lg font-black border-2 transition-colors",
                            pill.taken ? "bg-green-100 border-green-200 text-green-700" : "bg-white border-slate-200 text-slate-700"
                          )}>
                            {pill.taken ? 'Taken' : 'Take Now'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'vitals' && (
            <motion.div 
              key="vitals"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-black uppercase tracking-tight mb-6">Health Trends</h2>
              
              <div className="bg-white border-2 border-slate-200 p-4 pt-8 rounded-3xl shadow-md overflow-hidden relative">
                <div className="absolute top-4 left-6 flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="text-sm font-bold text-slate-500 uppercase">SYS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <span className="text-sm font-bold text-slate-500 uppercase">DIA</span>
                  </div>
                </div>
                <p className="text-xl font-bold mb-6 mt-8 px-2">Blood Pressure (Past 7 Logs)</p>
                <div className="h-64 w-full -ml-4 pr-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={vitals}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis 
                        dataKey="date" 
                        tickFormatter={(str) => str.split('-')[2]} 
                        fontSize={14}
                        fontFamily="font-sans"
                        fontWeight={600}
                        tick={{ fill: '#94A3B8' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis 
                        fontSize={14} 
                        fontWeight={600}
                        tick={{ fill: '#94A3B8' }}
                        axisLine={false}
                        tickLine={false}
                        domain={[60, 160]}
                      />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="bp_systolic" 
                        stroke="#ef4444" 
                        strokeWidth={6} 
                        dot={{ r: 8, strokeWidth: 4, stroke: '#fff' }} 
                        name="Systolic"
                        animationDuration={1500}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="bp_diastolic" 
                        stroke="#3b82f6" 
                        strokeWidth={6} 
                        dot={{ r: 8, strokeWidth: 4, stroke: '#fff' }}
                        name="Diastolic"
                        animationDuration={1500}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <button className="w-full bg-slate-900 text-white p-8 rounded-4xl text-3xl font-black shadow-xl active:scale-95 transition-all flex items-center justify-center gap-4 group">
                <Plus className="w-12 h-12 group-hover:rotate-90 transition-transform duration-300" /> ADD NEW LOG
              </button>

              <div className="space-y-4">
                <h3 className="text-xl font-black uppercase text-slate-400 tracking-widest">History</h3>
                {vitals.slice().reverse().map((log, i) => (
                  <div key={i} className="bg-white border-2 border-slate-100 p-6 rounded-3xl flex justify-between items-center shadow-sm">
                    <div>
                      <p className="text-lg font-bold text-slate-400 uppercase tracking-tighter">{format(new Date(log.date), 'MMM dd')}</p>
                      <p className="text-3xl font-black flex items-baseline gap-1 mr-4">
                        {log.bp_systolic}/{log.bp_diastolic}
                        <span className="text-sm font-bold text-slate-300">mmHg</span>
                      </p>
                    </div>
                    <div className="text-right bg-blue-50 px-4 py-2 rounded-2xl border border-blue-100">
                      <p className="text-sm font-black text-blue-400 uppercase tracking-widest text-center">Pulse</p>
                      <p className="text-3xl font-black text-blue-600 leading-none">{log.heartRate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'camps' && (activeTab === 'camps') && (
            <motion.div 
              key="camps"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-black uppercase px-2 tracking-tight">ASHA Health Camps</h2>
              <div className="space-y-4">
                {camps.map(camp => (
                  <div key={camp.id} className="bg-white border-4 border-l-[16px] border-l-orange-500 border-slate-200 p-7 rounded-3xl shadow-md group active:scale-[0.98] transition-transform">
                    <div className="flex justify-between items-start mb-3">
                       <p className="text-xl font-black text-orange-600 uppercase tracking-tighter">
                        {format(new Date(camp.date), 'EEEE, MMM dd')}
                       </p>
                       <span className="bg-orange-100 text-orange-700 px-4 py-1 rounded-full text-base font-black uppercase tracking-tighter">Upcoming</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{camp.title}</h3>
                    <div className="flex items-center gap-3 text-xl font-medium opacity-70">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                        <Stethoscope className="w-6 h-6 text-slate-500" />
                      </div>
                      <span className="leading-tight">{camp.location}</span>
                    </div>
                  </div>
                ))}
                
                <div className="bg-slate-50 border-4 border-dashed border-slate-200 p-12 rounded-4xl text-center">
                  <Calendar className="w-16 h-16 mx-auto mb-6 opacity-10" />
                  <p className="text-2xl font-bold opacity-30 leading-snug">New health camps will be posted here by your local ASHA worker.</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <div className="text-center space-y-4 pt-10">
                <div className="relative w-44 h-44 mx-auto">
                    <div className="w-full h-full bg-slate-200 rounded-full flex items-center justify-center border-8 border-white shadow-2xl overflow-hidden grayscale">
                      <User className="w-28 h-28 text-slate-400" />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-green-500 w-10 h-10 rounded-full border-4 border-white" />
                </div>
                <h2 className="text-4xl font-black tracking-tight">{profile.name}</h2>
                <p className="text-2xl text-slate-500 font-bold uppercase tracking-widest">{profile.age} Years Old</p>
              </div>

              <div className="bg-white border-2 border-slate-200 rounded-4xl p-8 shadow-sm space-y-6">
                <h3 className="text-2xl font-black uppercase flex items-center gap-3 tracking-tight">
                  <Stethoscope className="text-orange-500 w-8 h-8" /> Medical Profile
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {profile.conditions.map((c, i) => (
                    <div key={i} className="bg-slate-50 border-2 border-slate-100 p-5 rounded-2xl flex items-center gap-4">
                        <div className="w-4 h-4 bg-orange-400 rounded-full shrink-0" />
                        <span className="text-xl font-bold text-slate-800">{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-white border-2 border-slate-200 p-7 rounded-3xl text-2xl font-black text-left flex justify-between items-center group active:scale-[0.98] transition-all">
                  <span>Medical Reports</span>
                  <ChevronRight className="group-hover:translate-x-2 transition-transform w-8 h-8" />
                </button>
                <button className="w-full bg-white border-2 border-slate-200 p-7 rounded-3xl text-2xl font-black text-left flex justify-between items-center group active:scale-[0.98] transition-all">
                  <span>Contact Doctor</span>
                  <ChevronRight className="group-hover:translate-x-2 transition-transform w-8 h-8" />
                </button>
                <button className="w-full bg-white border-2 border-slate-200 p-7 rounded-3xl text-2xl font-black text-left flex justify-between items-center group active:scale-[0.98] transition-all text-red-600">
                  <span>Logout</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* SOS Modal */}
      <AnimatePresence>
        {showSOS && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-red-600 z-[100] flex flex-col items-center justify-center p-8 text-white text-center sm:rounded-none"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.15, 1],
                boxShadow: ["0 0 0px 0px rgba(255,255,255,0.4)", "0 0 50px 20px rgba(255,255,255,0.2)", "0 0 0px 0px rgba(255,255,255,0.4)"]
              }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-56 h-56 bg-white text-red-600 rounded-full flex items-center justify-center mb-10 shadow-2xl relative"
            >
              <AlertTriangle className="w-32 h-32" />
            </motion.div>
            <h2 className="text-7xl font-black mb-6 tracking-tighter uppercase">EMERGENCY</h2>
            <p className="text-3xl font-bold mb-14 max-w-sm leading-tight opacity-90 underline decoration-white/30 underline-offset-8">Connecting you to the nearest ASHA Worker and medical services...</p>
            
            <button 
              onClick={() => setShowSOS(false)}
              className="bg-white text-red-600 px-16 py-8 rounded-4xl text-3xl font-black shadow-2xl uppercase tracking-tight active:scale-90 transition-transform"
            >
              Cancel Help
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-8 border-slate-50 p-4 px-6 z-50 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
        <div className="max-w-xl mx-auto flex justify-between items-end gap-2">
          {[
            { id: 'daily', icon: CheckCircle2, label: 'Today' },
            { id: 'meds', icon: Pill, label: 'Meds' },
            { id: 'vitals', icon: HeartPulse, label: 'Trends' },
            { id: 'camps', icon: Calendar, label: 'Camps' },
            { id: 'profile', icon: User, label: 'Profile' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex flex-col items-center flex-1 py-1 rounded-2xl transition-all relative group",
                activeTab === tab.id ? "text-orange-600" : "text-slate-400"
              )}
            >
              <div className="relative mb-1">
                <tab.icon className={cn(
                    "w-9 h-9 transition-all duration-300", 
                    activeTab === tab.id ? "scale-125 -translate-y-1" : "group-hover:scale-110"
                )} />
                {activeTab === tab.id && (
                    <motion.div 
                        layoutId="nav-dot" 
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-orange-600 rounded-full" 
                    />
                )}
              </div>
              <span className={cn(
                  "text-[12px] font-black uppercase tracking-tighter transition-all",
                  activeTab === tab.id ? "opacity-100" : "opacity-60"
                )}>
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
