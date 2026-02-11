import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { LayoutDashboard, TrendingUp, Users, DollarSign, Calendar, Download, RefreshCw, AlertCircle, CheckCircle, Clock, Target, BarChart3, PieChart as PieIcon, Activity } from 'lucide-react';
import './styles/index.css';

// Mock data
const revenueData = [
  { name: 'Jan', revenue: 42000, target: 40000 },
  { name: 'Feb', revenue: 45000, target: 42000 },
  { name: 'Mar', revenue: 52000, target: 45000 },
  { name: 'Apr', revenue: 48000, target: 48000 },
  { name: 'May', revenue: 61000, target: 52000 },
  { name: 'Jun', revenue: 55000, target: 55000 },
  { name: 'Jul', revenue: 67000, target: 60000 },
];

const trafficData = [
  { name: 'Mon', visitors: 2400, sessions: 1800 },
  { name: 'Tue', visitors: 2100, sessions: 1600 },
  { name: 'Wed', visitors: 2800, sessions: 2100 },
  { name: 'Thu', visitors: 3200, sessions: 2400 },
  { name: 'Fri', visitors: 2900, sessions: 2200 },
  { name: 'Sat', visitors: 1800, sessions: 1400 },
  { name: 'Sun', visitors: 1600, sessions: 1200 },
];

const conversionData = [
  { name: 'Visitors', value: 45200, color: '#6366f1' },
  { name: 'Signups', value: 8900, color: '#10b981' },
  { name: 'Active', value: 4500, color: '#f59e0b' },
  { name: 'Paid', value: 1200, color: '#ef4444' },
];

const recentTransactions = [
  { id: 1, customer: 'Acme Corp', amount: 2499, status: 'completed', date: '2024-01-15' },
  { id: 2, customer: 'TechStart Inc', amount: 999, status: 'completed', date: '2024-01-15' },
  { id: 3, customer: 'Global Labs', amount: 4999, status: 'pending', date: '2024-01-14' },
  { id: 4, customer: 'DataFlow', amount: 1499, status: 'completed', date: '2024-01-14' },
  { id: 5, customer: 'CloudNine', amount: 2999, status: 'failed', date: '2024-01-13' },
];

const topPages = [
  { page: '/pricing', views: 12450, bounceRate: '32%' },
  { page: '/features', views: 8920, bounceRate: '28%' },
  { page: '/docs', views: 6780, bounceRate: '45%' },
  { page: '/blog', views: 5430, bounceRate: '52%' },
  { page: '/contact', views: 3210, bounceRate: '38%' },
];

const metrics = [
  { label: 'Total Revenue', value: '$318,000', change: '+12.5%', positive: true, icon: DollarSign },
  { label: 'Active Users', value: '4,521', change: '+8.2%', positive: true, icon: Users },
  { label: 'Conversion Rate', value: '2.8%', change: '+0.4%', positive: true, icon: TrendingUp },
  { label: 'Avg. Session', value: '4m 32s', change: '-2.1%', positive: false, icon: Clock },
];

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [chartPeriod, setChartPeriod] = useState('week');

  const getStatusBadge = (status) => {
    const styles = {
      completed: 'status-success',
      pending: 'status-warning',
      failed: 'status-danger',
    };
    const labels = {
      completed: 'Completed',
      pending: 'Pending',
      failed: 'Failed',
    };
    return <span className={`status-badge ${styles[status]}`}>{labels[status]}</span>;
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <Activity size={28} />
          MetricFlow
        </div>
        
        <nav>
          <div className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            <LayoutDashboard size={20} />
            Overview
          </div>
          <div className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
            <BarChart3 size={20} />
            Analytics
          </div>
          <div className={`nav-item ${activeTab === 'metrics' ? 'active' : ''}`} onClick={() => setActiveTab('metrics')}>
            <Target size={20} />
            Metrics
          </div>
          <div className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`} onClick={() => setActiveTab('reports')}>
            <PieIcon size={20} />
            Reports
          </div>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '32px' }}>
          <div className="nav-item">
            <Calendar size={20} />
            Last 30 Days
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header animate-in">
          <div>
            <h1 className="header-title">Dashboard</h1>
            <p className="header-subtitle">Welcome back! Here's what's happening with your metrics.</p>
          </div>
          <div className="header-actions">
            <button className="btn btn-secondary">
              <RefreshCw size={18} />
              Refresh
            </button>
            <button className="btn btn-primary">
              <Download size={18} />
              Export
            </button>
          </div>
        </header>

        {/* Metrics Grid */}
        <div className="metrics-grid animate-in">
          {metrics.map((metric, index) => (
            <div className="metric-card" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p className="metric-label">{metric.label}</p>
                  <p className="metric-value">{metric.value}</p>
                </div>
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  borderRadius: '12px', 
                  background: 'rgba(99, 102, 241, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <metric.icon size={24} color="#6366f1" />
                </div>
              </div>
              <div className={`metric-change ${metric.positive ? 'positive' : 'negative'}`}>
                {metric.positive ? <TrendingUp size={16} /> : <AlertCircle size={16} />}
                {metric.change} from last month
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="charts-grid animate-in">
          {/* Revenue Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Revenue Overview</h3>
              <div className="chart-tabs">
                <button className="chart-tab" onClick={() => setChartPeriod('day')}>Day</button>
                <button className={`chart-tab ${chartPeriod === 'week' ? 'active' : ''}`} onClick={() => setChartPeriod('week')}>Week</button>
                <button className="chart-tab" onClick={() => setChartPeriod('month')}>Month</button>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip 
                  contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Legend />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" fillOpacity={1} fill="url(#colorRevenue)" name="Revenue" />
                <Line type="monotone" dataKey="target" stroke="#10b981" strokeDasharray="5 5" dot={false} name="Target" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Conversion Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Conversion Funnel</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={conversionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {conversionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Traffic Chart */}
        <div className="chart-card animate-in" style={{ marginBottom: '32px' }}>
          <div className="chart-header">
            <h3 className="chart-title">Traffic & Engagement</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Legend />
              <Bar dataKey="visitors" fill="#6366f1" name="Visitors" radius={[4, 4, 0, 0]} />
              <Bar dataKey="sessions" fill="#10b981" name="Sessions" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tables Grid */}
        <div className="charts-grid animate-in">
          {/* Recent Transactions */}
          <div className="table-card">
            <div className="chart-header">
              <h3 className="chart-title">Recent Transactions</h3>
              <button className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>View All</button>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx) => (
                  <tr key={tx.id}>
                    <td>{tx.customer}</td>
                    <td>${tx.amount.toLocaleString()}</td>
                    <td>{getStatusBadge(tx.status)}</td>
                    <td>{tx.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Top Pages */}
          <div className="table-card">
            <div className="chart-header">
              <h3 className="chart-title">Top Pages</h3>
              <button className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>View All</button>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Page</th>
                  <th>Views</th>
                  <th>Bounce</th>
                </tr>
              </thead>
              <tbody>
                {topPages.map((page, index) => (
                  <tr key={index}>
                    <td>{page.page}</td>
                    <td>{page.views.toLocaleString()}</td>
                    <td>{page.bounceRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
