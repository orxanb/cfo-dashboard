import React, { useState } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Plus, GripVertical, Maximize2, Minimize2, X, Bell, TrendingUp, TrendingDown, ChevronDown, BarChart3, Type, Building2, Wallet, ArrowUpRight, ArrowDownRight, CreditCard, Receipt, Users, DollarSign, LayoutDashboard, BookOpen, Briefcase, FileText, Settings, PiggyBank, ArrowLeftRight, ChevronRight, Search, CheckCircle, AlertCircle, Clock, Code2, Zap, LogOut, Download, Filter, Eye, RefreshCw } from "lucide-react";

// ── Sample Data ──
const bankBalances = [
  { bank: "Kapital Bank", AZN: 245000, USD: 182000, EUR: 67000 },
  { bank: "PASHA Bank", AZN: 389000, USD: 520000, EUR: 134000 },
  { bank: "ABB", AZN: 112000, USD: 95000, EUR: 28000 },
];

const cashFlowData = [
  { period: "Mon", deposits: 48000, withdrawals: 32000 },
  { period: "Tue", deposits: 62000, withdrawals: 41000 },
  { period: "Wed", deposits: 35000, withdrawals: 28000 },
  { period: "Thu", deposits: 71000, withdrawals: 55000 },
  { period: "Fri", deposits: 54000, withdrawals: 37000 },
];

const monthlyFlow = [
  { period: "Jan", deposits: 890000, withdrawals: 720000 },
  { period: "Feb", deposits: 950000, withdrawals: 810000 },
  { period: "Mar", deposits: 1120000, withdrawals: 880000 },
  { period: "Apr", deposits: 780000, withdrawals: 650000 },
];

const clientFunds = [
  { type: "Margin Trading", wallets: 156, totalBalance: 4250000, totalEquity: 4890000 },
  { type: "Local Brokerage", wallets: 89, totalBalance: 2180000, totalEquity: 2180000 },
  { type: "Foreign Brokerage", wallets: 43, totalBalance: 1560000, totalEquity: 1720000 },
  { type: "Portfolio Mgmt", wallets: 12, totalBalance: 8900000, totalEquity: 9450000 },
];

const duePayables = [
  { vendor: "Bloomberg Terminal", amount: 12500, currency: "USD", due: "Apr 18", status: "upcoming" },
  { vendor: "AWS Infrastructure", amount: 3200, currency: "USD", due: "Apr 20", status: "upcoming" },
  { vendor: "Office Rent", amount: 8500, currency: "AZN", due: "Apr 15", status: "overdue" },
  { vendor: "Audit Services", amount: 15000, currency: "AZN", due: "Apr 22", status: "upcoming" },
];

const dueReceivables = [
  { client: "AzInvest LLC", amount: 45000, currency: "AZN", due: "Apr 16", status: "upcoming" },
  { client: "Caspian Capital", amount: 22000, currency: "USD", due: "Apr 14", status: "overdue" },
  { client: "Silk Road Fund", amount: 18000, currency: "USD", due: "Apr 19", status: "upcoming" },
];

const notifications = [
  { type: "alert", text: "Margin call: Client #2847 equity below 50%", time: "2 min ago" },
  { type: "approval", text: "Wire transfer ₼125,000 pending approval", time: "15 min ago" },
  { type: "info", text: "Monthly P&L report ready for review", time: "1 hour ago" },
  { type: "alert", text: "Office rent payment overdue (Apr 15)", time: "3 hours ago" },
  { type: "info", text: "BPMC sync completed — 847 transactions imported", time: "5 hours ago" },
];

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];

// ── Data for Other Sections ──
const chartOfAccounts = [
  { code: "01", name: "Əsas vəsaitlər (Fixed Assets)", type: "Asset", balance: 2450000, currency: "AZN", children: [{ code: "01.01", name: "Binalar", balance: 1500000 }, { code: "01.02", name: "Avadanlıq", balance: 950000 }] },
  { code: "02", name: "Qeyri-maddi aktivlər (Intangible Assets)", type: "Asset", balance: 180000, currency: "AZN" },
  { code: "06", name: "Uzunmüddətli maliyyə qoyuluşları", type: "Asset", balance: 12500000, currency: "AZN" },
  { code: "31", name: "Bank hesabları (Bank Accounts)", type: "Asset", balance: 1772000, currency: "AZN" },
  { code: "33", name: "Valyuta hesabları (Currency Accounts)", type: "Asset", balance: 1026000, currency: "USD" },
  { code: "50", name: "Nizamnamə kapitalı (Charter Capital)", type: "Equity", balance: 5000000, currency: "AZN" },
  { code: "60", name: "Ödənilə biləcək hesablar (AP)", type: "Liability", balance: 342500, currency: "USD" },
  { code: "70", name: "Satışdan gəlir (Revenue)", type: "Revenue", balance: 3200000, currency: "AZN" },
  { code: "80", name: "Mənfəət vergisi (Profit Tax)", type: "Expense", balance: 420000, currency: "AZN" },
];

const journalEntries = [
  { date: "2026-04-14", entry: "JE-2026-0847", description: "Client deposit - AzInvest LLC", debit: "31 (Bank)", credit: "76 (Client Funds)", amount: 125000, currency: "AZN", status: "Posted", source: "BPMC" },
  { date: "2026-04-14", entry: "JE-2026-0846", description: "Commission income", debit: "33 (Currency)", credit: "70 (Revenue)", amount: 3450, currency: "USD", status: "Posted", source: "BPMC" },
  { date: "2026-04-13", entry: "JE-2026-0845", description: "Office rent payment", debit: "44 (Expenses)", credit: "31 (Bank)", amount: 8500, currency: "AZN", status: "Posted", source: "Manual" },
  { date: "2026-04-13", entry: "JE-2026-0844", description: "Bloomberg terminal", debit: "44 (Expenses)", credit: "60 (AP)", amount: 12500, currency: "USD", status: "Draft", source: "Manual" },
  { date: "2026-04-12", entry: "JE-2026-0843", description: "FX gain on USD", debit: "31 (Bank)", credit: "83 (FX Gain)", amount: 15200, currency: "AZN", status: "Posted", source: "BPMC" },
];

const investments = [
  { name: "Azerbaijan Gov Bond 2028", type: "Bond", quantity: "-", costBasis: 500000, fairValue: 512000, unrealizedPL: 12000, maturity: "2028-06-15" },
  { name: "SOCAR Shares", type: "Stock", quantity: 10000, costBasis: 180000, fairValue: 195000, unrealizedPL: 15000, maturity: "-" },
  { name: "US Treasury ETF", type: "Fund", quantity: 500, costBasis: 125000, fairValue: 121000, unrealizedPL: -4000, maturity: "2030-12-31" },
  { name: "Kapital Bank Bond 2027", type: "Bond", quantity: "-", costBasis: 300000, fairValue: 308000, unrealizedPL: 8000, maturity: "2027-08-20" },
];

const fxPositions = [
  { currency: "USD", amount: 797000, rate: 1.70, aznEquiv: 1354900 },
  { currency: "EUR", amount: 229000, rate: 1.84, aznEquiv: 421360 },
];

const fullPayables = [
  { vendor: "Bloomberg L.P.", invoice: "BLO-2024-5428", amount: 12500, currency: "USD", dueDate: "2026-04-20", status: "Pending" },
  { vendor: "AWS Inc.", invoice: "AWS-2024-0847", amount: 3200, currency: "USD", dueDate: "2026-04-18", status: "Pending" },
  { vendor: "Office Rent", invoice: "RENT-2026-04", amount: 8500, currency: "AZN", dueDate: "2026-04-01", status: "Overdue" },
  { vendor: "Audit Services", invoice: "AUDIT-2026", amount: 45000, currency: "AZN", dueDate: "2026-05-15", status: "Pending" },
];

const fullReceivables = [
  { client: "Azer Investment Group", type: "Margin Trading", amount: 15500, currency: "AZN", dueDate: "2026-04-16", status: "Pending" },
  { client: "Mammadov Eldar", type: "Portfolio Mgmt", amount: 3200, currency: "AZN", dueDate: "2026-04-10", status: "Overdue" },
  { client: "Caspian Capital LLC", type: "Local Brokerage", amount: 8900, currency: "AZN", dueDate: "2026-04-25", status: "Pending" },
];

const clients = [
  { name: "Azer Investment Group", type: "Legal", walletBalance: 245000, services: ["Margin Trading", "Local Brokerage", "Portfolio Mgmt"], totalEquity: 890000, status: "Active", accounts: [{ id: "MT-001", service: "Margin Trading", balance: 145000, equity: 520000, margin: "28%" }, { id: "LB-001", service: "Local Brokerage", balance: 60000, equity: 230000, margin: "-" }, { id: "PM-001", service: "Portfolio Mgmt", balance: 40000, equity: 140000, margin: "-" }] },
  { name: "Mammadov Eldar", type: "Individual", walletBalance: 12500, services: ["Margin Trading"], totalEquity: 34200, status: "Active", accounts: [{ id: "MT-047", service: "Margin Trading", balance: 12500, equity: 34200, margin: "36%" }] },
  { name: "Caspian Capital LLC", type: "Legal", walletBalance: 180000, services: ["Margin Trading", "Foreign Brokerage", "Local Brokerage", "Portfolio Mgmt"], totalEquity: 1250000, status: "Active", accounts: [{ id: "MT-012", service: "Margin Trading", balance: 80000, equity: 650000, margin: "12%" }, { id: "FB-003", service: "Foreign Brokerage", balance: 45000, equity: 280000, margin: "-" }, { id: "LB-008", service: "Local Brokerage", balance: 30000, equity: 180000, margin: "-" }, { id: "PM-005", service: "Portfolio Mgmt", balance: 25000, equity: 140000, margin: "-" }] },
  { name: "Silk Road Partners", type: "Legal", walletBalance: 520000, services: ["Margin Trading", "Foreign Brokerage"], totalEquity: 2100000, status: "Active", accounts: [{ id: "MT-003", service: "Margin Trading", balance: 320000, equity: 1500000, margin: "21%" }, { id: "FB-001", service: "Foreign Brokerage", balance: 200000, equity: 600000, margin: "-" }] },
];

const syncLog = [
  { timestamp: "2026-04-14 14:35:22", type: "Transaction", status: "Success", details: "125 entries synced" },
  { timestamp: "2026-04-14 13:05:18", type: "Client", status: "Success", details: "5 clients updated" },
  { timestamp: "2026-04-14 12:00:45", type: "Account", status: "Failed", details: "Connection timeout — retrying" },
];

const apiCallsData = [
  { hour: "00:00", calls: 120 }, { hour: "04:00", calls: 95 }, { hour: "08:00", calls: 240 },
  { hour: "12:00", calls: 385 }, { hour: "16:00", calls: 420 }, { hour: "20:00", calls: 280 },
];

const reportsData = {
  "Central Bank": [
    { name: "Monthly Compliance", freq: "Monthly", period: "Apr 2026", generated: "2026-04-10", status: "Ready" },
    { name: "Annual Report", freq: "Annual", period: "2025", generated: "2026-02-15", status: "Ready" },
  ],
  "Tax Service": [
    { name: "VAT Report", freq: "Monthly", period: "Mar 2026", generated: "2026-04-03", status: "Ready" },
    { name: "Profit Tax", freq: "Quarterly", period: "Q1 2026", generated: "2026-04-07", status: "Pending" },
  ],
  "Client Reports": [
    { name: "Account Statements", freq: "Monthly", period: "Mar 2026", generated: "2026-04-01", status: "Ready" },
  ],
};

// ── Sidebar Items ──
const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: BookOpen, label: "General Ledger" },
  { icon: Briefcase, label: "Investments" },
  { icon: PiggyBank, label: "Treasury" },
  { icon: ArrowDownRight, label: "Payables" },
  { icon: ArrowUpRight, label: "Receivables" },
  { icon: Users, label: "Client Accounts" },
  { icon: ArrowLeftRight, label: "ERP Integration" },
  { icon: FileText, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

// ══════════════════════════════════════
// ── DASHBOARD WIDGET COMPONENTS ──
// ══════════════════════════════════════

function FinancialPositionCompact() {
  const totalAZN = bankBalances.reduce((s, b) => s + b.AZN, 0);
  const totalUSD = bankBalances.reduce((s, b) => s + b.USD, 0);
  const totalEUR = bankBalances.reduce((s, b) => s + b.EUR, 0);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Total Cash Position</span>
        <span className="text-xs text-emerald-500 flex items-center gap-1"><TrendingUp size={12}/> +3.2%</span>
      </div>
      <div className="text-2xl font-semibold text-gray-900">₼ {totalAZN.toLocaleString()}</div>
      <div className="flex gap-4 text-sm text-gray-500">
        <span>$ {totalUSD.toLocaleString()}</span>
        <span>€ {totalEUR.toLocaleString()}</span>
      </div>
    </div>
  );
}

function FinancialPositionExpanded() {
  const totalAZN = bankBalances.reduce((s, b) => s + b.AZN, 0);
  const totalUSD = bankBalances.reduce((s, b) => s + b.USD, 0);
  const totalEUR = bankBalances.reduce((s, b) => s + b.EUR, 0);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Total Cash Position</span>
        <span className="text-xs text-emerald-500 flex items-center gap-1"><TrendingUp size={12}/> +3.2% MTD</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-blue-50 rounded-xl p-3">
          <div className="text-xs text-blue-600 mb-1">AZN</div>
          <div className="text-lg font-semibold text-gray-900">₼ {totalAZN.toLocaleString()}</div>
        </div>
        <div className="bg-emerald-50 rounded-xl p-3">
          <div className="text-xs text-emerald-600 mb-1">USD</div>
          <div className="text-lg font-semibold text-gray-900">$ {totalUSD.toLocaleString()}</div>
        </div>
        <div className="bg-amber-50 rounded-xl p-3">
          <div className="text-xs text-amber-600 mb-1">EUR</div>
          <div className="text-lg font-semibold text-gray-900">€ {totalEUR.toLocaleString()}</div>
        </div>
      </div>
      <div className="space-y-2">
        {bankBalances.map((b, i) => (
          <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50 rounded px-2 -mx-2">
            <div className="flex items-center gap-2">
              <Building2 size={14} className="text-gray-400"/>
              <span className="text-sm text-gray-700">{b.bank}</span>
            </div>
            <div className="flex gap-4 text-sm">
              <span className="text-gray-900">₼{b.AZN.toLocaleString()}</span>
              <span className="text-gray-500">${b.USD.toLocaleString()}</span>
              <span className="text-gray-400">€{b.EUR.toLocaleString()}</span>
              <ChevronRight size={14} className="text-gray-300"/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CashFlowCompact() {
  const totalDep = cashFlowData.reduce((s, d) => s + d.deposits, 0);
  const totalWith = cashFlowData.reduce((s, d) => s + d.withdrawals, 0);
  const net = totalDep - totalWith;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Net Cash Flow (This Week)</span>
        <span className={`text-xs flex items-center gap-1 ${net >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
          {net >= 0 ? <TrendingUp size={12}/> : <TrendingDown size={12}/>} {net >= 0 ? '+' : ''}{((net/totalDep)*100).toFixed(1)}%
        </span>
      </div>
      <div className={`text-2xl font-semibold ${net >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
        {net >= 0 ? '+' : ''}₼ {net.toLocaleString()}
      </div>
      <div className="flex gap-4 text-sm">
        <span className="text-emerald-500">↑ ₼{totalDep.toLocaleString()}</span>
        <span className="text-red-400">↓ ₼{totalWith.toLocaleString()}</span>
      </div>
    </div>
  );
}

function CashFlowExpanded() {
  const [period, setPeriod] = useState("WTD");
  const [viewType, setViewType] = useState("chart");
  const data = period === "MTD" ? monthlyFlow : cashFlowData;
  const totalDep = data.reduce((s, d) => s + d.deposits, 0);
  const totalWith = data.reduce((s, d) => s + d.withdrawals, 0);
  const net = totalDep - totalWith;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Cash Flow</span>
        <div className="flex items-center gap-2">
          <div className="flex bg-gray-100 rounded-lg p-0.5">
            {["Today", "WTD", "MTD", "YTD"].map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-2 py-1 text-xs rounded-md transition-all ${period === p ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
                {p}
              </button>
            ))}
          </div>
          <div className="flex bg-gray-100 rounded-lg p-0.5">
            <button onClick={() => setViewType("chart")} className={`p-1 rounded-md ${viewType === "chart" ? 'bg-white shadow' : ''}`}><BarChart3 size={12}/></button>
            <button onClick={() => setViewType("text")} className={`p-1 rounded-md ${viewType === "text" ? 'bg-white shadow' : ''}`}><Type size={12}/></button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center">
          <div className="text-xs text-gray-500">Deposits</div>
          <div className="text-sm font-semibold text-emerald-600">₼ {totalDep.toLocaleString()}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-500">Withdrawals</div>
          <div className="text-sm font-semibold text-red-500">₼ {totalWith.toLocaleString()}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-gray-500">Net</div>
          <div className={`text-sm font-semibold ${net >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>{net >= 0 ? '+' : ''}₼ {net.toLocaleString()}</div>
        </div>
      </div>
      {viewType === "chart" ? (
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={data} barGap={2}>
            <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}/>
            <Bar dataKey="deposits" fill="#10b981" radius={[4, 4, 0, 0]} barSize={16}/>
            <Bar dataKey="withdrawals" fill="#f87171" radius={[4, 4, 0, 0]} barSize={16}/>
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div className="space-y-2">
          {data.map((d, i) => (
            <div key={i} className="flex items-center justify-between text-sm py-1.5 border-b border-gray-100">
              <span className="text-gray-600">{d.period}</span>
              <div className="flex gap-6">
                <span className="text-emerald-600">+₼{d.deposits.toLocaleString()}</span>
                <span className="text-red-400">-₼{d.withdrawals.toLocaleString()}</span>
                <span className={d.deposits - d.withdrawals >= 0 ? 'text-emerald-700 font-medium' : 'text-red-500 font-medium'}>
                  {d.deposits - d.withdrawals >= 0 ? '+' : ''}₼{(d.deposits - d.withdrawals).toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ClientFundsCompact() {
  const totalEquity = clientFunds.reduce((s, c) => s + c.totalEquity, 0);
  const totalClients = clientFunds.reduce((s, c) => s + c.wallets, 0);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Client Funds</span>
        <span className="text-xs text-gray-400">{totalClients} wallets</span>
      </div>
      <div className="text-2xl font-semibold text-gray-900">$ {totalEquity.toLocaleString()}</div>
      <div className="text-sm text-gray-500">Total Equity Across All Services</div>
    </div>
  );
}

function ClientFundsExpanded() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Client Funds by Service</span>
        <span className="text-xs text-gray-400">{clientFunds.reduce((s,c) => s + c.wallets, 0)} total wallets</span>
      </div>
      <div className="flex gap-2">
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={120}>
            <PieChart>
              <Pie data={clientFunds} dataKey="totalEquity" nameKey="type" cx="50%" cy="50%" innerRadius={30} outerRadius={50}>
                {clientFunds.map((_, i) => <Cell key={i} fill={COLORS[i]}/>)}
              </Pie>
              <Tooltip formatter={(v) => `$${v.toLocaleString()}`} contentStyle={{ fontSize: 12, borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-2">
          {clientFunds.map((c, i) => (
            <div key={i} className="flex items-center justify-between cursor-pointer hover:bg-gray-50 rounded px-2 py-1 -mx-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }}/>
                <span className="text-xs text-gray-600">{c.type}</span>
              </div>
              <div className="text-right">
                <div className="text-xs font-medium text-gray-900">${c.totalEquity.toLocaleString()}</div>
                <div className="text-xs text-gray-400">{c.wallets} clients</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DuePayablesCompact() {
  const overdue = duePayables.filter(p => p.status === "overdue").length;
  const total = duePayables.reduce((s, p) => s + p.amount, 0);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Due Payables</span>
        {overdue > 0 && <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">{overdue} overdue</span>}
      </div>
      <div className="text-2xl font-semibold text-gray-900">{duePayables.length} items</div>
      <div className="text-sm text-gray-500">Total: ₼ {total.toLocaleString()}</div>
    </div>
  );
}

function DuePayablesExpanded() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Accounts Payable — Due</span>
        <span className="text-xs text-gray-400">{duePayables.length} items</span>
      </div>
      <div className="space-y-2">
        {duePayables.map((p, i) => (
          <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50 rounded px-2 -mx-2">
            <div>
              <div className="text-sm text-gray-700">{p.vendor}</div>
              <div className="text-xs text-gray-400">Due {p.due}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-900">{p.currency === "USD" ? "$" : "₼"}{p.amount.toLocaleString()}</span>
              {p.status === "overdue" && <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded">overdue</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DueReceivablesCompact() {
  const overdue = dueReceivables.filter(r => r.status === "overdue").length;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Due Receivables</span>
        {overdue > 0 && <span className="text-xs bg-amber-100 text-amber-600 px-2 py-0.5 rounded-full">{overdue} overdue</span>}
      </div>
      <div className="text-2xl font-semibold text-gray-900">{dueReceivables.length} items</div>
      <div className="text-sm text-gray-500">Total: $ {dueReceivables.reduce((s,r) => s + r.amount, 0).toLocaleString()}</div>
    </div>
  );
}

function DueReceivablesExpanded() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Accounts Receivable — Due</span>
        <span className="text-xs text-gray-400">{dueReceivables.length} items</span>
      </div>
      <div className="space-y-2">
        {dueReceivables.map((r, i) => (
          <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50 rounded px-2 -mx-2">
            <div>
              <div className="text-sm text-gray-700">{r.client}</div>
              <div className="text-xs text-gray-400">Due {r.due}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-900">{r.currency === "USD" ? "$" : "₼"}{r.amount.toLocaleString()}</span>
              {r.status === "overdue" && <span className="text-xs bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded">overdue</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationsCompact() {
  const alerts = notifications.filter(n => n.type === "alert").length;
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Notifications</span>
        {alerts > 0 && <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">{alerts} alerts</span>}
      </div>
      <div className="text-2xl font-semibold text-gray-900">{notifications.length}</div>
      <div className="text-sm text-gray-500">Unread notifications</div>
    </div>
  );
}

function NotificationsExpanded() {
  const iconColors = { alert: "text-red-500 bg-red-50", approval: "text-amber-500 bg-amber-50", info: "text-blue-500 bg-blue-50" };
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Notifications</span>
        <button className="text-xs text-blue-500 hover:text-blue-700">Mark all read</button>
      </div>
      <div className="space-y-2">
        {notifications.map((n, i) => (
          <div key={i} className="flex items-start gap-3 py-2 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50 rounded px-2 -mx-2">
            <div className={`p-1.5 rounded-lg mt-0.5 ${iconColors[n.type]}`}>
              <Bell size={12}/>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-gray-700 leading-snug">{n.text}</div>
              <div className="text-xs text-gray-400 mt-1">{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Widget Registry ──
const WIDGET_REGISTRY = {
  financial_position: { label: "Financial Position", icon: DollarSign, compact: FinancialPositionCompact, expanded: FinancialPositionExpanded },
  cash_flow: { label: "Cash Flow", icon: ArrowLeftRight, compact: CashFlowCompact, expanded: CashFlowExpanded },
  client_funds: { label: "Client Funds", icon: Wallet, compact: ClientFundsCompact, expanded: ClientFundsExpanded },
  due_payables: { label: "Due Payables", icon: Receipt, compact: DuePayablesCompact, expanded: DuePayablesExpanded },
  due_receivables: { label: "Due Receivables", icon: CreditCard, compact: DueReceivablesCompact, expanded: DueReceivablesExpanded },
  notifications: { label: "Notifications", icon: Bell, compact: NotificationsCompact, expanded: NotificationsExpanded },
};

// ── Widget Card (macOS-style) ──
function WidgetCard({ widget, onRemove, onToggleSize }) {
  const reg = WIDGET_REGISTRY[widget.type];
  const Component = widget.size === "compact" ? reg.compact : reg.expanded;
  const Icon = reg.icon;
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow ${widget.size === "expanded" ? "col-span-2" : "col-span-1"}`}>
      <div className="flex items-center justify-between px-4 pt-3 pb-1">
        <div className="flex items-center gap-2">
          <GripVertical size={14} className="text-gray-300 cursor-grab"/>
          <Icon size={14} className="text-gray-400"/>
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">{reg.label}</span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={onToggleSize} className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600">
            {widget.size === "compact" ? <Maximize2 size={12}/> : <Minimize2 size={12}/>}
          </button>
          <button onClick={onRemove} className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-red-500">
            <X size={12}/>
          </button>
        </div>
      </div>
      <div className="px-4 pb-4 pt-1">
        <Component/>
      </div>
    </div>
  );
}

// ── Add Widget Modal ──
function AddWidgetModal({ onAdd, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl p-6 w-96 max-w-full" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Add Widget</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={18}/></button>
        </div>
        <div className="space-y-2">
          {Object.entries(WIDGET_REGISTRY).map(([key, reg]) => {
            const Icon = reg.icon;
            return (
              <div key={key} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-500"><Icon size={16}/></div>
                  <span className="text-sm font-medium text-gray-700">{reg.label}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => onAdd(key, "compact")} className="text-xs px-3 py-1.5 bg-gray-100 rounded-lg hover:bg-gray-200 text-gray-600">Compact</button>
                  <button onClick={() => onAdd(key, "expanded")} className="text-xs px-3 py-1.5 bg-blue-500 rounded-lg hover:bg-blue-600 text-white">Expanded</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Helpers ──
const fmt = (v, c = "AZN") => `${c === "USD" ? "$" : c === "EUR" ? "€" : "₼"} ${v.toLocaleString()}`;

const StatusBadge = ({ status }) => {
  const s = status?.toLowerCase();
  const colors = { posted: "bg-green-50 text-green-700", success: "bg-green-50 text-green-700", ready: "bg-green-50 text-green-700", active: "bg-green-50 text-green-700", pending: "bg-amber-50 text-amber-700", draft: "bg-amber-50 text-amber-700", upcoming: "bg-amber-50 text-amber-700", overdue: "bg-red-50 text-red-700", failed: "bg-red-50 text-red-700" };
  return <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[s] || "bg-gray-100 text-gray-600"}`}>{status}</span>;
};

// ══════════════════════════════════════
// ── SECTION PAGE COMPONENTS ──
// ══════════════════════════════════════

function GeneralLedgerPage() {
  const [tab, setTab] = useState("accounts");
  const [expanded, setExpanded] = useState({});
  const [tbView, setTbView] = useState("old");
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">General Ledger</h1>
      <div className="flex gap-1 border-b border-gray-200">
        {[["accounts","Chart of Accounts"],["entries","Journal Entries"],["trial","Trial Balance"]].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors ${tab === k ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>{l}</button>
        ))}
      </div>
      {tab === "accounts" && (
        <div className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1 relative"><Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400"/><input type="text" placeholder="Search accounts..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm"/></div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center gap-2"><Plus size={14}/> New Account</button>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200"><tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Code</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Account Name</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Type</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Balance</th>
              </tr></thead>
              <tbody className="divide-y divide-gray-100">
                {chartOfAccounts.map((a) => (
                  <React.Fragment key={a.code}>
                    <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => a.children && setExpanded(p => ({...p, [a.code]: !p[a.code]}))}>
                      <td className="px-5 py-3 text-sm font-mono text-blue-600">{a.code}</td>
                      <td className="px-5 py-3 text-sm text-gray-900 flex items-center gap-2">{a.children && <ChevronRight size={14} className={`text-gray-400 transition-transform ${expanded[a.code] ? 'rotate-90' : ''}`}/>}{a.name}</td>
                      <td className="px-5 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${a.type === 'Asset' ? 'bg-blue-50 text-blue-700' : a.type === 'Equity' ? 'bg-purple-50 text-purple-700' : a.type === 'Liability' ? 'bg-red-50 text-red-700' : a.type === 'Revenue' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>{a.type}</span></td>
                      <td className="px-5 py-3 text-sm text-right font-medium">{fmt(a.balance, a.currency)}</td>
                    </tr>
                    {a.children && expanded[a.code] && a.children.map(ch => (
                      <tr key={ch.code} className="bg-gray-50 hover:bg-gray-100">
                        <td className="px-5 py-2 text-sm font-mono text-gray-500 pl-10">{ch.code}</td>
                        <td className="px-5 py-2 text-sm text-gray-600 pl-14">{ch.name}</td>
                        <td className="px-5 py-2"></td>
                        <td className="px-5 py-2 text-sm text-right text-gray-600">{fmt(ch.balance)}</td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {tab === "entries" && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200"><tr>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Entry #</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Description</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Debit</th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Credit</th>
              <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Amount</th>
              <th className="px-5 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Status</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-100">
              {journalEntries.map((je, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-5 py-3 text-sm text-gray-500">{je.date}</td>
                  <td className="px-5 py-3 text-sm font-mono text-blue-600">{je.entry}</td>
                  <td className="px-5 py-3 text-sm text-gray-900">{je.description}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{je.debit}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{je.credit}</td>
                  <td className="px-5 py-3 text-sm text-right font-medium">{fmt(je.amount, je.currency)}</td>
                  <td className="px-5 py-3 text-center"><StatusBadge status={je.status}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {tab === "trial" && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">Account Plan:</span>
            <div className="flex bg-gray-100 rounded-lg p-0.5">
              <button onClick={() => setTbView("old")} className={`px-3 py-1.5 text-xs rounded-md ${tbView === "old" ? 'bg-white shadow text-gray-900' : 'text-gray-500'}`}>Old (2-digit)</button>
              <button onClick={() => setTbView("new")} className={`px-3 py-1.5 text-xs rounded-md ${tbView === "new" ? 'bg-white shadow text-gray-900' : 'text-gray-500'}`}>New (3-digit)</button>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200"><tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Account</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Debit</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Credit</th>
              </tr></thead>
              <tbody className="divide-y divide-gray-100">
                {chartOfAccounts.filter(a => ["Asset","Expense"].includes(a.type)).map(a => (
                  <tr key={a.code} className="hover:bg-gray-50"><td className="px-5 py-3 text-sm">{a.code} — {a.name.split("(")[0].trim()}</td><td className="px-5 py-3 text-sm text-right font-medium">{fmt(a.balance, a.currency)}</td><td className="px-5 py-3 text-sm text-right">-</td></tr>
                ))}
                {chartOfAccounts.filter(a => ["Equity","Liability","Revenue"].includes(a.type)).map(a => (
                  <tr key={a.code} className="hover:bg-gray-50"><td className="px-5 py-3 text-sm">{a.code} — {a.name.split("(")[0].trim()}</td><td className="px-5 py-3 text-sm text-right">-</td><td className="px-5 py-3 text-sm text-right font-medium">{fmt(a.balance, a.currency)}</td></tr>
                ))}
                <tr className="bg-gray-50 font-semibold"><td className="px-5 py-3 text-sm">Total</td><td className="px-5 py-3 text-sm text-right">₼ 17,348,000</td><td className="px-5 py-3 text-sm text-right">₼ 8,542,500</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function InvestmentsPage() {
  const [tab, setTab] = useState("instrument");
  const [lens, setLens] = useState("MMUS");
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Investments</h1>
        <div className="flex bg-gray-100 rounded-lg p-0.5">
          {["MMUS", "IFRS", "Tax"].map(l => (
            <button key={l} onClick={() => setLens(l)} className={`px-3 py-1.5 text-xs rounded-md font-medium ${lens === l ? 'bg-white shadow text-gray-900' : 'text-gray-500'}`}>{l}</button>
          ))}
        </div>
      </div>
      <div className="flex gap-1 border-b border-gray-200">
        {[["instrument","By Instrument"],["category","By Category"],["maturity","By Maturity"]].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-4 py-3 text-sm font-medium border-b-2 -mb-px ${tab === k ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}>{l}</button>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Total Cost Basis</div><div className="text-xl font-semibold">₼ 1,105,000</div></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Fair Value</div><div className="text-xl font-semibold">₼ 1,136,000</div></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Unrealized P&L</div><div className="text-xl font-semibold text-emerald-600">+₼ 31,000</div></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Reporting Standard</div><div className="text-xl font-semibold text-blue-600">{lens}</div></div>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200"><tr>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Instrument</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Type</th>
            <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Cost Basis</th>
            <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Fair Value</th>
            <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Unrealized P&L</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Maturity</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-100">
            {investments.map((inv, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-5 py-3 text-sm font-medium text-gray-900">{inv.name}</td>
                <td className="px-5 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${inv.type === 'Bond' ? 'bg-blue-50 text-blue-700' : inv.type === 'Stock' ? 'bg-purple-50 text-purple-700' : 'bg-amber-50 text-amber-700'}`}>{inv.type}</span></td>
                <td className="px-5 py-3 text-sm text-right">{fmt(inv.costBasis)}</td>
                <td className="px-5 py-3 text-sm text-right">{fmt(inv.fairValue)}</td>
                <td className={`px-5 py-3 text-sm text-right font-medium ${inv.unrealizedPL >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>{inv.unrealizedPL >= 0 ? '+' : ''}{fmt(inv.unrealizedPL)}</td>
                <td className="px-5 py-3 text-sm text-gray-500">{inv.maturity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TreasuryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Treasury</h1>
      <div className="grid grid-cols-3 gap-4">
        {bankBalances.map((b, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4"><Building2 size={16} className="text-gray-400"/><span className="font-medium text-gray-900">{b.bank}</span></div>
            <div className="space-y-2">
              <div className="flex justify-between"><span className="text-sm text-gray-500">AZN</span><span className="text-sm font-medium">₼ {b.AZN.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500">USD</span><span className="text-sm font-medium">$ {b.USD.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500">EUR</span><span className="text-sm font-medium">€ {b.EUR.toLocaleString()}</span></div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">FX Positions</h2>
        <table className="w-full">
          <thead className="border-b border-gray-200"><tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Currency</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Amount</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Rate</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">AZN Equivalent</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-100">
            {fxPositions.map((fx, i) => (
              <tr key={i}><td className="px-4 py-3 text-sm font-medium">{fx.currency}</td><td className="px-4 py-3 text-sm text-right">{fx.amount.toLocaleString()}</td><td className="px-4 py-3 text-sm text-right">{fx.rate}</td><td className="px-4 py-3 text-sm text-right font-medium">₼ {fx.aznEquiv.toLocaleString()}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Cash Flow Trend</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthlyFlow}>
            <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false}/>
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}/>
            <Bar dataKey="deposits" fill="#10b981" radius={[4, 4, 0, 0]} name="Deposits"/>
            <Bar dataKey="withdrawals" fill="#f87171" radius={[4, 4, 0, 0]} name="Withdrawals"/>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function PayablesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Accounts Payable</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center gap-2"><Plus size={14}/> New Invoice</button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Total Outstanding</div><div className="text-xl font-semibold">₼ 69,200</div></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Overdue</div><div className="text-xl font-semibold text-red-600">₼ 8,500</div></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Due This Week</div><div className="text-xl font-semibold text-amber-600">$ 15,700</div></div>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200"><tr>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Vendor</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Invoice</th>
            <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Amount</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Due Date</th>
            <th className="px-5 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Status</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-100">
            {fullPayables.map((p, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-5 py-3 text-sm font-medium text-gray-900">{p.vendor}</td>
                <td className="px-5 py-3 text-sm font-mono text-gray-500">{p.invoice}</td>
                <td className="px-5 py-3 text-sm text-right font-medium">{fmt(p.amount, p.currency)}</td>
                <td className="px-5 py-3 text-sm text-gray-500">{p.dueDate}</td>
                <td className="px-5 py-3 text-center"><StatusBadge status={p.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ReceivablesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Accounts Receivable</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center gap-2"><Plus size={14}/> New Invoice</button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Total Outstanding</div><div className="text-xl font-semibold">₼ 27,600</div></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Overdue</div><div className="text-xl font-semibold text-red-600">₼ 3,200</div></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Due This Week</div><div className="text-xl font-semibold text-amber-600">₼ 15,500</div></div>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200"><tr>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Client</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Service</th>
            <th className="px-5 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Amount</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Due Date</th>
            <th className="px-5 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Status</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-100">
            {fullReceivables.map((r, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-5 py-3 text-sm font-medium text-gray-900">{r.client}</td>
                <td className="px-5 py-3 text-sm text-gray-600">{r.type}</td>
                <td className="px-5 py-3 text-sm text-right font-medium">{fmt(r.amount, r.currency)}</td>
                <td className="px-5 py-3 text-sm text-gray-500">{r.dueDate}</td>
                <td className="px-5 py-3 text-center"><StatusBadge status={r.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ClientAccountsPage() {
  const [expanded, setExpanded] = useState(null);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Client Accounts</h1>
        <div className="flex gap-2">
          <div className="relative"><Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400"/><input type="text" placeholder="Search clients..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-64"/></div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center gap-2"><Plus size={14}/> New Client</button>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Total Clients</div><div className="text-xl font-semibold">{clients.length}</div></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Total Wallets</div><div className="text-xl font-semibold">{clients.reduce((s,c) => s + c.accounts.length, 0)}</div></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Total Balance</div><div className="text-xl font-semibold">₼ {clients.reduce((s,c) => s + c.walletBalance, 0).toLocaleString()}</div></div>
        <div className="bg-white rounded-xl border border-gray-200 p-4"><div className="text-xs text-gray-500 mb-1">Total Equity</div><div className="text-xl font-semibold">₼ {clients.reduce((s,c) => s + c.totalEquity, 0).toLocaleString()}</div></div>
      </div>
      <div className="space-y-3">
        {clients.map((c, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="flex items-center justify-between p-5 cursor-pointer hover:bg-gray-50" onClick={() => setExpanded(expanded === i ? null : i)}>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.type === 'Legal' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                  {c.type === 'Legal' ? <Building2 size={18}/> : <Users size={18}/>}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{c.name}</div>
                  <div className="text-xs text-gray-500">{c.type} · {c.services.join(", ")}</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right"><div className="text-xs text-gray-500">Wallet</div><div className="text-sm font-medium">₼ {c.walletBalance.toLocaleString()}</div></div>
                <div className="text-right"><div className="text-xs text-gray-500">Equity</div><div className="text-sm font-medium">₼ {c.totalEquity.toLocaleString()}</div></div>
                <StatusBadge status={c.status}/>
                <ChevronRight size={16} className={`text-gray-400 transition-transform ${expanded === i ? 'rotate-90' : ''}`}/>
              </div>
            </div>
            {expanded === i && (
              <div className="border-t border-gray-200 bg-gray-50 px-5 py-4">
                <table className="w-full">
                  <thead><tr>
                    <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500">Account ID</th>
                    <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500">Service</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-gray-500">Balance</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-gray-500">Equity</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-gray-500">Margin Used</th>
                  </tr></thead>
                  <tbody className="divide-y divide-gray-200">
                    {c.accounts.map((acc, j) => (
                      <tr key={j} className="hover:bg-gray-100">
                        <td className="px-3 py-2 text-sm font-mono text-blue-600">{acc.id}</td>
                        <td className="px-3 py-2 text-sm">{acc.service}</td>
                        <td className="px-3 py-2 text-sm text-right">₼ {acc.balance.toLocaleString()}</td>
                        <td className="px-3 py-2 text-sm text-right font-medium">₼ {acc.equity.toLocaleString()}</td>
                        <td className="px-3 py-2 text-sm text-right">{acc.margin}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ERPIntegrationPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">ERP Integration</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-50 rounded-lg"><Zap size={18} className="text-green-600"/></div>
            <div><div className="font-medium text-gray-900">BPMC v3.1</div><div className="text-xs text-gray-500">Primary ERP</div></div>
          </div>
          <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"/><span className="text-sm text-green-700">Connected</span></div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="text-xs text-gray-500 mb-1">Today's API Calls</div>
          <div className="text-2xl font-semibold">1,540</div>
          <div className="text-xs text-gray-400">of 10,000 daily limit</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="text-xs text-gray-500 mb-1">Last Sync</div>
          <div className="text-2xl font-semibold">5 min ago</div>
          <div className="text-xs text-gray-400">Next: in 25 min</div>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">API Traffic</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={apiCallsData}>
            <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false}/>
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}/>
            <Bar dataKey="calls" fill="#3b82f6" radius={[4, 4, 0, 0]}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200"><h2 className="font-semibold text-gray-900">Sync Log</h2></div>
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200"><tr>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Timestamp</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Type</th>
            <th className="px-5 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Status</th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Details</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-100">
            {syncLog.map((log, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-5 py-3 text-sm font-mono text-gray-500">{log.timestamp}</td>
                <td className="px-5 py-3 text-sm text-gray-900">{log.type}</td>
                <td className="px-5 py-3 text-center"><StatusBadge status={log.status}/></td>
                <td className="px-5 py-3 text-sm text-gray-600">{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ReportsPage() {
  const [expanded, setExpanded] = useState({});
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center gap-2"><Plus size={14}/> Generate Report</button>
      </div>
      <div className="space-y-4">
        {Object.entries(reportsData).map(([category, reports]) => (
          <div key={category} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-gray-50" onClick={() => setExpanded(p => ({...p, [category]: !p[category]}))}>
              <div className="flex items-center gap-3">
                <ChevronRight size={16} className={`text-gray-400 transition-transform ${expanded[category] ? 'rotate-90' : ''}`}/>
                <span className="font-medium text-gray-900">{category}</span>
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{reports.length}</span>
              </div>
            </div>
            {expanded[category] && (
              <div className="border-t border-gray-200">
                <table className="w-full">
                  <thead className="bg-gray-50"><tr>
                    <th className="px-5 py-2 text-left text-xs font-semibold text-gray-500">Report</th>
                    <th className="px-5 py-2 text-left text-xs font-semibold text-gray-500">Frequency</th>
                    <th className="px-5 py-2 text-left text-xs font-semibold text-gray-500">Period</th>
                    <th className="px-5 py-2 text-left text-xs font-semibold text-gray-500">Generated</th>
                    <th className="px-5 py-2 text-center text-xs font-semibold text-gray-500">Status</th>
                    <th className="px-5 py-2 text-center text-xs font-semibold text-gray-500">Actions</th>
                  </tr></thead>
                  <tbody className="divide-y divide-gray-100">
                    {reports.map((r, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-5 py-3 text-sm font-medium text-gray-900">{r.name}</td>
                        <td className="px-5 py-3 text-sm text-gray-500">{r.freq}</td>
                        <td className="px-5 py-3 text-sm text-gray-500">{r.period}</td>
                        <td className="px-5 py-3 text-sm text-gray-500">{r.generated}</td>
                        <td className="px-5 py-3 text-center"><StatusBadge status={r.status}/></td>
                        <td className="px-5 py-3 text-center"><button className="text-blue-600 hover:text-blue-800"><Download size={14}/></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsPage() {
  const [tab, setTab] = useState("company");
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
      <div className="flex gap-1 border-b border-gray-200">
        {[["company","Company"],["users","Users & Roles"],["integration","Integration"],["accounting","Accounting"]].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} className={`px-4 py-3 text-sm font-medium border-b-2 -mb-px ${tab === k ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}>{l}</button>
        ))}
      </div>
      {tab === "company" && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Company Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-xs text-gray-500 block mb-1">Company Name</label><input type="text" defaultValue="Investment Company LLC" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"/></div>
            <div><label className="text-xs text-gray-500 block mb-1">TIN</label><input type="text" defaultValue="1234567890" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"/></div>
            <div><label className="text-xs text-gray-500 block mb-1">License Number</label><input type="text" defaultValue="FIMSA-2024-001" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"/></div>
            <div><label className="text-xs text-gray-500 block mb-1">Reporting Currency</label><input type="text" defaultValue="AZN (Azerbaijani Manat)" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"/></div>
          </div>
        </div>
      )}
      {tab === "users" && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <div className="flex items-center justify-between"><h2 className="font-semibold text-gray-900">Users</h2><button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm"><Plus size={14} className="inline mr-1"/> Add User</button></div>
          {[{ name: "CFO", email: "cfo@company.az", role: "Admin" }, { name: "Accountant", email: "acc@company.az", role: "Editor" }, { name: "Auditor", email: "audit@company.az", role: "Viewer" }].map((u, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div><div className="text-sm font-medium text-gray-900">{u.name}</div><div className="text-xs text-gray-500">{u.email}</div></div>
              <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full">{u.role}</span>
            </div>
          ))}
        </div>
      )}
      {tab === "integration" && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">BPMC Integration</h2>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-xs text-gray-500 block mb-1">API Endpoint</label><input type="text" defaultValue="https://api.bpmc.az/v3.1" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono"/></div>
            <div><label className="text-xs text-gray-500 block mb-1">Sync Interval</label><input type="text" defaultValue="30 minutes" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"/></div>
            <div><label className="text-xs text-gray-500 block mb-1">API Key</label><input type="password" defaultValue="••••••••••••" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"/></div>
            <div><label className="text-xs text-gray-500 block mb-1">Auth Method</label><input type="text" defaultValue="HMAC-SHA256" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"/></div>
          </div>
        </div>
      )}
      {tab === "accounting" && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Accounting Standards</h2>
          <div className="space-y-3">
            {[{ name: "MMUS (Azerbaijan National)", active: true }, { name: "IFRS (International)", active: true }, { name: "Tax Accounting", active: true }].map((std, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <span className="text-sm text-gray-900">{std.name}</span>
                <div className={`w-10 h-6 rounded-full ${std.active ? 'bg-blue-600' : 'bg-gray-300'} flex items-center ${std.active ? 'justify-end' : 'justify-start'} px-0.5`}>
                  <div className="w-5 h-5 bg-white rounded-full shadow"/>
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div><label className="text-xs text-gray-500 block mb-1">Chart of Accounts</label><input type="text" defaultValue="Old (2-digit) + New (3-digit)" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"/></div>
            <div><label className="text-xs text-gray-500 block mb-1">Fiscal Year Start</label><input type="text" defaultValue="January 1" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"/></div>
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════
// ── MAIN APP ──
// ══════════════════════════════════════

export default function CFODashboard() {
  const [currentPage, setCurrentPage] = useState("Dashboard");
  const [widgets, setWidgets] = useState([
    { id: 1, type: "financial_position", size: "expanded" },
    { id: 2, type: "cash_flow", size: "expanded" },
    { id: 3, type: "client_funds", size: "expanded" },
    { id: 4, type: "notifications", size: "compact" },
    { id: 5, type: "due_payables", size: "compact" },
    { id: 6, type: "due_receivables", size: "compact" },
  ]);
  const [showAddWidget, setShowAddWidget] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const addWidget = (type, size) => {
    setWidgets([...widgets, { id: Date.now(), type, size }]);
    setShowAddWidget(false);
  };
  const removeWidget = (id) => setWidgets(widgets.filter(w => w.id !== id));
  const toggleSize = (id) => setWidgets(widgets.map(w => w.id === id ? { ...w, size: w.size === "compact" ? "expanded" : "compact" } : w));

  const renderPage = () => {
    switch (currentPage) {
      case "General Ledger": return <GeneralLedgerPage/>;
      case "Investments": return <InvestmentsPage/>;
      case "Treasury": return <TreasuryPage/>;
      case "Payables": return <PayablesPage/>;
      case "Receivables": return <ReceivablesPage/>;
      case "Client Accounts": return <ClientAccountsPage/>;
      case "ERP Integration": return <ERPIntegrationPage/>;
      case "Reports": return <ReportsPage/>;
      case "Settings": return <SettingsPage/>;
      default: return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-16' : 'w-56'} bg-white border-r border-gray-200 flex flex-col transition-all duration-200`}>
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">F</span>
            </div>
            {!sidebarCollapsed && <span className="font-semibold text-gray-900 text-sm">FinanceHub</span>}
          </div>
        </div>
        <nav className="flex-1 py-2">
          {sidebarItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <button key={i} onClick={() => setCurrentPage(item.label)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors
                ${currentPage === item.label ? 'text-blue-600 bg-blue-50 border-r-2 border-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                <Icon size={18}/>
                {!sidebarCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
        <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="p-4 border-t border-gray-100 text-gray-400 hover:text-gray-600">
          <ChevronDown size={16} className={`transform ${sidebarCollapsed ? '-rotate-90' : 'rotate-90'} transition-transform`}/>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="px-8 py-6">
          {currentPage === "Dashboard" ? (
            <>
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
                  <p className="text-sm text-gray-500 mt-1">Monday, April 14, 2026 — Last synced with BPMC: 5 min ago</p>
                </div>
                <button onClick={() => setShowAddWidget(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm">
                  <Plus size={16}/> Add Widget
                </button>
              </div>

              {/* Widget Grid */}
              <div className="grid grid-cols-2 gap-4">
                {widgets.map(w => (
                  <WidgetCard key={w.id} widget={w} onRemove={() => removeWidget(w.id)} onToggleSize={() => toggleSize(w.id)}/>
                ))}
              </div>

              {/* Empty State */}
              {widgets.length === 0 && (
                <div className="text-center py-20">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <LayoutDashboard size={24} className="text-gray-400"/>
                  </div>
                  <h3 className="text-lg font-medium text-gray-700 mb-2">Your dashboard is empty</h3>
                  <p className="text-sm text-gray-500 mb-4">Add widgets to build your command center</p>
                  <button onClick={() => setShowAddWidget(true)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 text-sm font-medium">
                    <Plus size={14} className="inline mr-1"/> Add your first widget
                  </button>
                </div>
              )}
            </>
          ) : renderPage()}
        </div>
      </div>

      {/* Add Widget Modal */}
      {showAddWidget && (
        <AddWidgetModal onAdd={addWidget} onClose={() => setShowAddWidget(false)}/>
      )}
    </div>
  );
}