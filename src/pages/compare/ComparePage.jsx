import { useState, useEffect } from "react";
import { useApp, USERS } from "../../context/AppContext";
import { getSummary } from "../../api/financeApi";
import { formatCurrency } from "../../utils/helpers";
import Skeleton from "../../components/ui/Skeleton";

export default function ComparePage() {
  const { state } = useApp();
  const [userA, setUserA] = useState(USERS[0]);
  const [userB, setUserB] = useState(USERS[1]);
  
  const [dataA, setDataA] = useState(null);
  const [dataB, setDataB] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchCompare() {
      setLoading(true);
      try {
        const [resA, resB] = await Promise.all([
          getSummary(userA),
          getSummary(userB)
        ]);
        setDataA(resA.data);
        setDataB(resB.data);
      } catch (err) {
        console.error("Comparison Error", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCompare();
  }, [userA, userB, state.transactions]); // also trigger when global transactions update if any

  if (state.role !== "admin") {
    return (
      <div className="flex flex-col items-center justify-center p-10 text-center glass-card mt-10">
        <h2 className="text-xl font-bold text-rose-500 mb-2">Access Denied</h2>
        <p className="text-slate-500">You must be an admin to view account comparisons.</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-1 mb-5">
        <h1 className="text-2xl font-bold font-outfit tracking-tight text-slate-900 dark:text-slate-100">Compare Accounts</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Side-by-side financial analysis (Admin Only)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="glass-card flex flex-col gap-2 relative">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1">Account A</label>
          <select 
            className="w-full bg-slate-50 border border-slate-200 dark:bg-white/[0.03] dark:border-white/10 rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-slate-100 outline-none transition-all cursor-pointer focus:border-indigo-500 focus:bg-white dark:focus:bg-white/5 appearance-none capitalize z-10"
            value={userA} 
            onChange={e => setUserA(e.target.value)}
          >
            {USERS.map(u => <option key={u} value={u} className="bg-white dark:bg-[#14142a]">{u}</option>)}
          </select>
        </div>

        <div className="glass-card flex flex-col gap-2 relative">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1">Account B</label>
          <select 
            className="w-full bg-slate-50 border border-slate-200 dark:bg-white/[0.03] dark:border-white/10 rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-slate-100 outline-none transition-all cursor-pointer focus:border-indigo-500 focus:bg-white dark:focus:bg-white/5 appearance-none capitalize z-10"
            value={userB} 
            onChange={e => setUserB(e.target.value)}
          >
            {USERS.map(u => <option key={u} value={u} className="bg-white dark:bg-[#14142a]">{u}</option>)}
          </select>
        </div>
      </div>

      {loading || !dataA || !dataB ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <Skeleton className="h-[200px]" />
           <Skeleton className="h-[200px]" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <CompareCard user={userA} data={dataA} opponentData={dataB} />
          <CompareCard user={userB} data={dataB} opponentData={dataA} />
        </div>
      )}
    </>
  );
}

function CompareCard({ user, data, opponentData }) {
  const isWinner = (key) => data[key] > opponentData[key];
  const isExpenseWinner = (key) => data[key] < opponentData[key]; // Lower expense is better

  const createStat = (label, key, isLowerBetter = false) => {
    const val = data[key];
    const winning = isLowerBetter ? isExpenseWinner(key) : isWinner(key);
    const tie = data[key] === opponentData[key];

    return (
      <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-white/5 last:border-0 group hover:bg-slate-50/50 dark:hover:bg-white/[0.02] -mx-4 px-4 transition-colors">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</span>
        <div className="flex items-center gap-3">
          <span className={`font-outfit font-bold tracking-wide ${winning && !tie ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-200'}`}>
            {formatCurrency(val)}
          </span>
          {!tie && (
            <span className={`text-[0.6rem] w-5 h-5 flex items-center justify-center rounded-full ${winning ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400'}`}>
              {winning ? 'W' : 'L'}
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="glass-card flex flex-col gap-2 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white capitalize">{user}</h3>
        <div className="text-xs font-semibold px-2 py-1 bg-slate-100 dark:bg-white/10 rounded-md text-slate-500 dark:text-slate-300">
          User Summary
        </div>
      </div>
      
      <div className="flex flex-col">
        {createStat("Net Balance", "totalBalance")}
        {createStat("Total Income", "totalIncome")}
        {createStat("Total Expense", "totalExpense", true)}
        {createStat("This Month Income", "monthIncome")}
        {createStat("This Month Expense", "monthExpense", true)}
      </div>
    </div>
  );
}
