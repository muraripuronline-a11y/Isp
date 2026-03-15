import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import { 
  LayoutDashboard, BookOpen, Users, UserPlus, GraduationCap, 
  ClipboardList, FileText, Bell, LogOut, Menu, X, Check, 
  XCircle, MessageSquare, Info, Calendar, Award, MoreVertical,
  Router as RouterIcon, CreditCard, TrendingUp, MessageCircle, ShieldCheck,
  ChevronDown, ChevronRight, UserCheck, Settings, Database,
  Smartphone, HelpCircle, Activity, Lock, Key, Trash2, Ban, Zap, RefreshCw,
  PlusCircle, History, Power, Globe, RotateCcw, Monitor, Package, Search, Filter,
  User as UserIcon, ArrowRight
} from 'lucide-react';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, 
  Title, Tooltip, Legend, ArcElement, PointElement, LineElement 
} from 'chart.js';
import { Bar, Doughnut, Pie } from 'react-chartjs-2';
import { User, Course, Subject, Staff, Student, Leave, Notification, Feedback } from './types';

ChartJS.register(
  CategoryScale, LinearScale, BarElement, Title, Tooltip, 
  Legend, ArcElement, PointElement, LineElement
);

const API_URL = '/api';

const Login = ({ onLogin }: { onLogin: (user: User) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });
      console.log('Login response:', res.data);
      onLogin(res.data);
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-page">
      <div className="card p-4 shadow-lg" style={{ width: '400px' }}>
        <h2 className="text-center mb-4 fw-bold text-primary">Super Admin Panel</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input 
              type="text" 
              className="form-control" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="Enter email or 'superadmin'"
            />
          </div>
          <div className="mb-4">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-control" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="Enter password"
            />
          </div>
          <button type="submit" className="btn btn-primary w-full py-2 fw-bold" style={{ background: 'linear-gradient(to right, #667eea, #764ba2)', border: 'none' }}>
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
};

const Sidebar = ({ user, onLogout, notificationsCount }: { user: User, onLogout: () => void, notificationsCount: number }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  useEffect(() => {
    const handleClickOutside = () => {
      setShowProfileDropdown(false);
    };
    if (showProfileDropdown) {
      window.addEventListener('click', handleClickOutside);
    }
    return () => window.removeEventListener('click', handleClickOutside);
  }, [showProfileDropdown]);

  const toggleMenu = (label: string) => {
    setExpandedMenus(prev => 
      prev.includes(label) ? prev.filter(m => m !== label) : [...prev, label]
    );
  };

  const isActive = (path: string) => location.pathname === path ? 'active' : '';

  const menuItems: any = {
    superadmin: [
      { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
      { 
        label: 'Operators & Manager', 
        icon: <Users size={20} />,
        children: [
          { path: '/operators', label: 'Operators' },
          { path: '/sub-operators', label: 'Sub-Operators' },
          { path: '/managers', label: 'Managers' },
          { path: '/notice-broadcast', label: 'Notice Broadcast' },
        ]
      },
      { 
        label: 'Router OLT & Package', 
        icon: <RouterIcon size={20} />,
        children: [
          { path: '/vpn-accounts', label: 'VPN Accounts' },
          { path: '/port-forwarding', label: 'Port Forwarding' },
          { path: '/routers', label: 'Routers' },
          { path: '/ipv4-pools', label: 'IPv4 Pools' },
          { path: '/ipv6-pools', label: 'PPP/IPv6 Pools' },
          { path: '/ppp-profiles', label: 'PPP/Profiles' },
          { path: '/master-packages', label: 'Master Packages' },
          { path: '/my-packages', label: 'My Packages' },
          { path: '/operators-packages', label: 'Operators Packages' },
          { path: '/olt', label: 'OLT' },
        ]
      },
      { 
        label: 'Customers', 
        icon: <UserCheck size={20} />,
        children: [
          { path: '/new-customer', label: 'New Customer' },
          { path: '/all-customers', label: 'All Customers' },
          { path: '/online-customers', label: 'Online Customers' },
          { path: '/offline-customers', label: 'Offline Customers' },
          { path: '/customer-zone', label: 'Customer Zone' },
          { path: '/data-collection', label: 'Data Collection' },
          { path: '/mandatory-fields', label: 'Mandatory Fields' },
          { path: '/import-ppp', label: 'Import PPP Customers' },
          { path: '/backup-settings', label: 'Backup & Auth Settings' },
          { path: '/btrc-report', label: 'BTRC Report' },
          { path: '/deleted-customers', label: 'Deleted Customers' },
          { path: '/terms', label: 'Terms and Conditions' },
        ]
      },
      { 
        label: 'Bills and Payments', 
        icon: <CreditCard size={20} />,
        children: [
          { path: '/isp-biller', label: 'ISP/Biller' },
          { path: '/billing-profile', label: 'Billing Profile' },
          { path: '/payment-gateways', label: 'Payment Gateways' },
          { path: '/payment-notifications', label: 'Payment Notifications' },
          { path: '/payments', label: 'Payments' },
          { path: '/payment-summary', label: 'Payment Summary' },
          { path: '/bills', label: 'Bills' },
          { path: '/bills-summary', label: 'Bills Summary' },
          { path: '/due-notifier', label: 'Due Notifier' },
          { path: '/expiration-notifier', label: 'Expiration Notifier' },
          { path: '/payment-link-broadcast', label: 'Payment Link Broadcast' },
        ]
      },
      { 
        label: 'Customer Complaints', 
        icon: <MessageSquare size={20} />,
        children: [
          { path: '/complaints', label: 'Complaints' },
          { path: '/complaint-categories', label: 'Complaint Categories' },
          { path: '/departments', label: 'Departments' },
          { path: '/support-team', label: 'Support Team' },
          { path: '/archived-complaints', label: 'Archived Complaints' },
          { path: '/reporting', label: 'Reporting' },
        ]
      },
      { 
        label: 'Incomes & Expenses', 
        icon: <TrendingUp size={20} />,
        children: [
          { path: '/incomes', label: 'Incomes' },
          { path: '/expenses', label: 'Expenses' },
          { path: '/expense-category', label: 'Expense Category' },
          { path: '/expense-report', label: 'Expense Report' },
          { path: '/income-vs-expense', label: 'V Income Vs. Expense' },
        ]
      },
      { 
        label: 'SMS', 
        icon: <MessageCircle size={20} />,
        children: [
          { path: '/whatsapp-api', label: 'WhatsApp API' },
          { path: '/sms-balance', label: 'SMS Balance' },
          { path: '/send-sms', label: 'Send SMS' },
          { path: '/sms-history', label: 'SMS History' },
          { path: '/sms-payments', label: 'SMS Payments' },
          { path: '/balance-statement', label: 'Balance Statement' },
          { path: '/sms-broadcast', label: 'SMS Broadcast' },
          { path: '/sms-controls', label: 'SMS Controls' },
          { path: '/sms-insights', label: 'SMS Insights' },
        ]
      },
      { 
        label: 'Security', 
        icon: <ShieldCheck size={20} />,
        children: [
          { path: '/change-password', label: 'Change Password' },
          { path: '/two-factor', label: 'Two Factor' },
          { path: '/auth-logs', label: 'Authentication Logs' },
        ]
      },
      { 
        label: 'Subscription', 
        icon: <Activity size={20} />,
        children: [
          { path: '/sub-bills', label: 'Bills' },
          { path: '/sub-payments', label: 'Payments' },
        ]
      },
      { label: 'Logout', icon: <LogOut size={20} />, action: 'logout' },
    ],
    staff: [
      { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
      { path: '/attendance', label: 'Take Attendance', icon: <ClipboardList size={20} /> },
      { path: '/view-attendance', label: 'View Attendance', icon: <ClipboardList size={20} /> },
      { path: '/manage-exams', label: 'Manage Exams', icon: <Award size={20} /> },
      { path: '/apply-leave', label: 'Apply Leave', icon: <Calendar size={20} /> },
      { path: '/notifications', label: 'Notifications', icon: <Bell size={20} /> },
      { label: 'Logout', icon: <LogOut size={20} />, action: 'logout' },
    ],
    student: [
      { path: '/dashboard', label: 'Home', icon: <LayoutDashboard size={20} /> },
      { path: '/view-attendance', label: 'View Attendance', icon: <ClipboardList size={20} /> },
      { path: '/exam-results', label: 'Exam Results', icon: <Award size={20} /> },
      { path: '/notifications', label: 'Notifications', icon: <Bell size={20} /> },
      { path: '/apply-leave', label: 'Apply Leave', icon: <Calendar size={20} /> },
      { path: '/feedback', label: 'Feedback', icon: <MessageSquare size={20} /> },
      { label: 'Logout', icon: <LogOut size={20} />, action: 'logout' },
    ]
  };

  return (
    <>
      <nav className="navbar navbar-light bg-white shadow-sm d-lg-none sticky-top px-3">
        <div className="container-fluid p-0">
          <div className="d-flex align-items-center gap-2">
            <button className="btn border-0 p-0" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
            <span className="navbar-brand fw-bold text-primary mb-0">Super Admin</span>
          </div>
        </div>
      </nav>

      <div className={`sidebar-backdrop ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(false)}></div>

      <div className={`sidebar ${isOpen ? 'active' : ''}`}>
        <div className="p-4 text-center border-bottom border-secondary mb-3 position-relative">
          <div className="mb-3 d-flex justify-content-center">
            <img 
              src={user.profile_pic ? `/images/${user.profile_pic}` : 'https://cdn-icons-png.flaticon.com/512/149/149071.png'} 
              className="profile-img-large" 
              alt="Profile"
            />
          </div>
          <h5 className="mb-0 fw-bold text-white">{user.full_name}</h5>
          <small className="text-muted text-uppercase fw-bold" style={{ fontSize: '10px', letterSpacing: '1px' }}>{user.role === 'superadmin' ? 'Super Admin' : user.role}</small>
        </div>
        <div className="nav flex-column flex-nowrap overflow-auto custom-scrollbar" style={{ maxHeight: 'calc(100vh - 220px)' }}>
          {menuItems[user.role]?.map((item: any, index: number) => (
            item.isHeader ? (
              <small key={index} className="px-4 py-2 text-muted fw-bold mt-2">{item.label}</small>
            ) : item.children ? (
              <div key={index} className="w-100">
                <button 
                  className={`nav-link w-100 border-0 bg-transparent text-start d-flex align-items-center justify-content-between ${expandedMenus.includes(item.label) ? 'text-primary' : ''}`}
                  onClick={() => toggleMenu(item.label)}
                >
                  <div className="d-flex align-items-center gap-2">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {expandedMenus.includes(item.label) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </button>
                {expandedMenus.includes(item.label) && (
                  <div className="bg-dark-subtle py-1">
                    {item.children.map((child: any, childIndex: number) => (
                      <Link 
                        key={childIndex} 
                        to={child.path} 
                        className={`nav-link ps-5 py-2 small ${isActive(child.path)}`}
                        onClick={() => setIsOpen(false)}
                      >
                        <span style={{ fontSize: '0.85rem' }}>{">"} {child.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : item.action === 'logout' ? (
              <button 
                key={index} 
                className="nav-link w-100 border-0 bg-transparent text-start d-flex align-items-center gap-2 text-danger" 
                onClick={() => {
                  setIsOpen(false);
                  onLogout();
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ) : (
              <Link key={index} to={item.path!} className={`nav-link ${isActive(item.path!)}`} onClick={() => setIsOpen(false)}>
                {item.icon}
                <span>{item.label}</span>
                {item.badge ? <span className="badge bg-danger rounded-pill ms-auto">{item.badge}</span> : null}
              </Link>
            )
          ))}
        </div>
      </div>
    </>
  );
};

const TopNav = ({ user, onLogout }: { user: User, onLogout: () => void }) => {
  return (
    <div className="top-nav d-none d-lg-flex">
      <div className="d-flex align-items-center gap-3 ms-auto">
        <div className="text-end">
          <div className="fw-bold small">{user.full_name}</div>
          <div className="text-muted small text-uppercase">{user.role === 'superadmin' ? 'Super Admin' : user.role}</div>
        </div>
      </div>
    </div>
  );
};

const SuperAdminDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // In a real app, these values would come from backend variables
    // such as $todaySuspendedCustomers, $totalActiveCustomers, etc.
    const mockStats = {
      todaySuspendedCustomers: 0,
      todayCollectedAmount: 0,
      todayAmountToBeCollected: 0,
      todaySmsSent: 0,
      todayComplaints: 0,
      smsBalance: "0.00 BDT",
      unpaid: { total: 0, yours: 0, operators: 0 },
      paid: { total: 0, yours: 0, operators: 0 },
      totalComplaints: 0,
      suspended: { total: 0, yours: 0, operators: 0 },
      disabled: { total: 0, yours: 0, operators: 0 },
      active: { total: 0, yours: 0, operators: 0 },
      online: { total: 0, yours: 0, operators: 0 },
    };
    setStats(mockStats);
  }, []);

  if (error) return <div className="alert alert-danger m-4">{error}</div>;
  if (!stats) return <div className="p-4">Loading dashboard...</div>;

  const today = new Date();
  const formattedDate = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(today);

  const StatCard = ({ title, value, details, footerText, footerLink, icon, bgColor }: any) => (
    <Link to={footerLink} className={`small-box ${bgColor} text-decoration-none d-block shadow-sm position-relative p-4 h-100`} style={{ borderRadius: '20px', minHeight: '180px' }}>
      <div className="inner">
        <h2 className="fw-bold mb-2 text-white" style={{ fontSize: '2.5rem' }}>{value}</h2>
        <p className="mb-0 text-white fw-medium" style={{ fontSize: '1.15rem' }}>{title}</p>
        {details && <div className="text-white opacity-75 small mt-2" style={{ fontSize: '0.9rem' }}>{details}</div>}
      </div>
      <div className="icon opacity-10" style={{ position: 'absolute', top: '20px', right: '20px' }}>
        {React.cloneElement(icon as React.ReactElement, { size: 56 })}
      </div>
      <div className="position-absolute" style={{ bottom: '25px', left: '24px' }}>
        <div className="d-flex align-items-center gap-1 text-white" style={{ fontSize: '1rem' }}>
          <span>{footerText}</span>
          <ArrowRight size={16} />
        </div>
      </div>
    </Link>
  );

  return (
    <div className="container-fluid py-4">
      <div className="mb-5">
        <h5 className="text-secondary fst-italic fw-normal mb-3" style={{ fontSize: '1.2rem', color: '#6c757d' }}>
          Today's update for you ({formattedDate})
        </h5>
        <hr className="opacity-10" />
      </div>

      <div className="row g-4 mb-5">
        <div className="col-12 col-md-6 col-lg-4">
          <StatCard 
            title="Customers will be suspended" 
            value={stats.todaySuspendedCustomers} 
            footerText="More info" 
            footerLink="/all-customers" 
            icon={<Ban />} 
            bgColor="bg-red-gradient" 
          />
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <StatCard 
            title="Collected Amount" 
            value={stats.todayCollectedAmount} 
            footerText="More info" 
            footerLink="/payments" 
            icon={<CreditCard />} 
            bgColor="bg-teal-gradient" 
          />
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <StatCard 
            title="Amount to be collected" 
            value={stats.todayAmountToBeCollected} 
            footerText="More info" 
            footerLink="/bills" 
            icon={<FileText />} 
            bgColor="bg-blue-gradient" 
          />
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <StatCard 
            title="SMS Sent" 
            value={stats.todaySmsSent} 
            footerText="More info" 
            footerLink="/sms-history" 
            icon={<MessageSquare />} 
            bgColor="bg-purple-gradient" 
          />
        </div>
        <div className="col-12 col-md-6 col-lg-4">
          <StatCard 
            title="Customer Complaints" 
            value={stats.todayComplaints} 
            footerText="More info" 
            footerLink="/complaints" 
            icon={<MessageCircle />} 
            bgColor="bg-blue-gradient" 
          />
        </div>
      </div>

      <div className="mb-5">
        <h5 className="text-secondary fst-italic fw-normal mb-3" style={{ fontSize: '1.2rem', color: '#6c757d' }}>
          Current condition in one look
        </h5>
        <hr className="opacity-10" />
      </div>

      <div className="row g-4">
        <div className="col-12 col-md-6 col-lg-3">
          <StatCard 
            title="SMS Balance" 
            value={stats.smsBalance} 
            footerText="Add SMS Balance" 
            footerLink="/sms-payments" 
            icon={<Smartphone />} 
            bgColor="bg-blue-gradient" 
          />
        </div>
        <div className="col-12 col-md-6 col-lg-3">
          <StatCard 
            title="Paid Customers" 
            value={stats.paid.total} 
            details={`${stats.paid.yours} (Yours) + ${stats.paid.operators} (Operator's)`}
            footerText="More info" 
            footerLink="/all-customers" 
            icon={<Check />} 
            bgColor="bg-teal-gradient" 
          />
        </div>
        <div className="col-12 col-md-6 col-lg-3">
          <StatCard 
            title="Unpaid Customers" 
            value={stats.unpaid.total} 
            details={`${stats.unpaid.yours} (Yours) + ${stats.unpaid.operators} (Operator's)`}
            footerText="More info" 
            footerLink="/all-customers" 
            icon={<XCircle />} 
            bgColor="bg-red-gradient" 
          />
        </div>
        <div className="col-12 col-md-6 col-lg-3">
          <StatCard 
            title="Customer Complaints" 
            value={stats.totalComplaints} 
            footerText="More info" 
            footerLink="/complaints" 
            icon={<MessageCircle />} 
            bgColor="bg-blue-gradient" 
          />
        </div>
        <div className="col-12 col-md-6 col-lg-3">
          <StatCard 
            title="Suspended Customers" 
            value={stats.suspended.total} 
            details={`${stats.suspended.yours} (Yours) + ${stats.suspended.operators} (Operator's)`}
            footerText="More info" 
            footerLink="/all-customers" 
            icon={<Ban />} 
            bgColor="bg-red-gradient" 
          />
        </div>
        <div className="col-12 col-md-6 col-lg-3">
          <StatCard 
            title="Active Customers" 
            value={stats.active.total} 
            details={`${stats.active.yours} (Yours) + ${stats.active.operators} (Operator's)`}
            footerText="More info" 
            footerLink="/all-customers" 
            icon={<UserCheck />} 
            bgColor="bg-teal-gradient" 
          />
        </div>
        <div className="col-12 col-md-6 col-lg-3">
          <StatCard 
            title="Disabled Customers" 
            value={stats.disabled.total} 
            details={`${stats.disabled.yours} (Yours) + ${stats.disabled.operators} (Operator's)`}
            footerText="More info" 
            footerLink="/all-customers" 
            icon={<XCircle />} 
            bgColor="bg-red-gradient" 
          />
        </div>
        <div className="col-12 col-md-6 col-lg-3">
          <StatCard 
            title="Online Customers" 
            value={stats.online.total} 
            details={`${stats.online.yours} (Yours) + ${stats.online.operators} (Operator's)`}
            footerText="More info" 
            footerLink="/online-customers" 
            icon={<Globe />} 
            bgColor="bg-green-gradient" 
          />
        </div>
      </div>
    </div>
  );
};

const StaffDashboard = ({ user }: { user: User }) => {
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('StaffDashboard: Fetching stats for user ID:', user.id);
    axios.get(`${API_URL}/staff/stats/${user.id}`)
      .then(res => setStats(res.data))
      .catch(err => {
        console.error('Staff stats fetch error:', err);
        const msg = err.response?.data?.error || err.message || 'Failed to load dashboard data.';
        setError(msg);
      });
  }, [user.id]);

  if (error) return <div className="alert alert-danger m-4">{error}</div>;
  if (!stats) return <div className="p-4">Loading dashboard...</div>;

  const barData = {
    labels: stats.attendanceData.map((d: any) => d.subject),
    datasets: [{
      label: 'Present Count',
      data: stats.attendanceData.map((d: any) => d.present_count),
      backgroundColor: '#ffc107',
    }]
  };

  const pieData = {
    labels: stats.ratio.map((r: any) => r.status),
    datasets: [{
      data: stats.ratio.map((r: any) => r.count),
      backgroundColor: ['#38ef7d', '#ff512f'],
    }]
  };

  return (
    <div className="container-fluid">
      <h3 className="fw-bold mb-4">Staff Dashboard</h3>
      <div className="row">
        <div className="col-md-3">
          <div className="small-box bg-teal-gradient">
            <div className="inner"><h3>{stats.studentsCount}</h3><p>Total Students</p></div>
            <div className="icon"><GraduationCap /></div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="small-box bg-green-gradient">
            <div className="inner"><h3>{stats.attendanceCount}</h3><p>Attendance Count</p></div>
            <div className="icon"><ClipboardList /></div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="small-box bg-red-gradient">
            <div className="inner"><h3>{stats.leavesCount}</h3><p>My Leaves</p></div>
            <div className="icon"><Calendar /></div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="small-box bg-blue-gradient">
            <div className="inner"><h3>{stats.subjectsCount}</h3><p>Total Subjects</p></div>
            <div className="icon"><FileText /></div>
          </div>
        </div>
      </div>
      <div className="row mt-4">
        <div className="col-lg-8">
          <div className="card p-4">
            <h5 className="fw-bold mb-4">Subject-wise Attendance</h5>
            <div className="horizontal-scroll"><div className="chart-container"><Bar data={barData} options={{ maintainAspectRatio: false }} /></div></div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card p-4">
            <h5 className="fw-bold mb-4">Attendance Ratio</h5>
            <div className="chart-container"><Pie data={pieData} options={{ maintainAspectRatio: false }} /></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StudentDashboard = ({ user }: { user: User }) => {
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('StudentDashboard: Fetching stats for user ID:', user.id);
    axios.get(`${API_URL}/student/stats/${user.id}`)
      .then(res => setStats(res.data))
      .catch(err => {
        console.error('Student stats fetch error:', err);
        const msg = err.response?.data?.error || err.message || 'Failed to load dashboard data.';
        setError(msg);
      });
  }, [user.id]);

  if (error) return <div className="alert alert-danger m-4">{error}</div>;
  if (!stats) return <div className="p-4">Loading dashboard...</div>;

  const presentPercent = stats.total > 0 ? Math.round((stats.attended / stats.total) * 100) : 0;
  const absentPercent = 100 - presentPercent;

  const barData = {
    labels: stats.attendanceData.map((d: any) => d.subject),
    datasets: [{
      label: 'Classes Attended',
      data: stats.attendanceData.map((d: any) => d.present_count),
      backgroundColor: '#ffc107',
    }]
  };

  const doughnutData = {
    labels: ['Present', 'Absent'],
    datasets: [{
      data: [stats.attended, stats.total - stats.attended],
      backgroundColor: ['#38ef7d', '#ff512f'],
    }]
  };

  return (
    <div className="container-fluid">
      <h3 className="fw-bold mb-4">Student Dashboard</h3>
      <div className="row">
        <div className="col-md-3">
          <div className="small-box bg-teal-gradient">
            <div className="inner"><h3>{stats.attended}</h3><p>Classes Attended</p></div>
            <div className="icon"><Check /></div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="small-box bg-green-gradient">
            <div className="inner"><h3>{presentPercent}%</h3><p>Attendance Percentage</p></div>
            <div className="icon"><ClipboardList /></div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="small-box bg-red-gradient">
            <div className="inner"><h3>{absentPercent}%</h3><p>Absence Percentage</p></div>
            <div className="icon"><XCircle /></div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="small-box bg-blue-gradient">
            <div className="inner"><h3>{stats.subjectsCount}</h3><p>Total Subjects</p></div>
            <div className="icon"><FileText /></div>
          </div>
        </div>
      </div>
      <div className="row mt-4">
        <div className="col-lg-8">
          <div className="card p-4">
            <h5 className="fw-bold mb-4">Subject-wise Present Count</h5>
            <div className="horizontal-scroll"><div className="chart-container"><Bar data={barData} options={{ maintainAspectRatio: false }} /></div></div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card p-4">
            <h5 className="fw-bold mb-4">Attendance Distribution</h5>
            <div className="chart-container"><Doughnut data={doughnutData} options={{ maintainAspectRatio: false }} /></div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Academic = ({ type }: { type: 'courses' | 'subjects' }) => {
  const [data, setData] = useState<any[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [name, setName] = useState('');
  const [courseId, setCourseId] = useState('');

  const fetchData = () => {
    axios.get(`${API_URL}/${type}`).then(res => setData(res.data));
    if (type === 'subjects') axios.get(`${API_URL}/courses`).then(res => setCourses(res.data));
  };

  useEffect(fetchData, [type]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post(`${API_URL}/${type}`, { name, course_id: courseId });
    setName('');
    fetchData();
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure?')) {
      await axios.delete(`${API_URL}/${type}/${id}`);
      fetchData();
    }
  };

  return (
    <div className="container-fluid">
      <h3 className="fw-bold mb-4">{type === 'courses' ? 'Manage Courses' : 'Manage Subjects'}</h3>
      <div className="row">
        <div className="col-md-4">
          <div className="card p-4">
            <h5 className="fw-bold mb-3">Add {type === 'courses' ? 'Course' : 'Subject'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              {type === 'subjects' && (
                <div className="mb-3">
                  <label className="form-label">Course</label>
                  <select className="form-select" value={courseId} onChange={(e) => setCourseId(e.target.value)} required>
                    <option value="">Select Course</option>
                    {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              )}
              <button type="submit" className="btn btn-primary w-full">Add</button>
            </form>
          </div>
        </div>
        <div className="col-md-8">
          <div className="card p-4">
            <table className="table table-hover table-striped">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  {type === 'subjects' && <th>Course</th>}
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.map(item => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    {type === 'subjects' && <td>{item.course_name}</td>}
                    <td>
                      <button onClick={() => handleDelete(item.id)} className="btn btn-danger btn-sm"><X size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const StaffManagement = ({ mode }: { mode: 'add' | 'manage' }) => {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [formData, setFormData] = useState({ full_name: '', email: '', gender: 'Male', address: '' });
  const [file, setFile] = useState<File | null>(null);

  const fetchStaff = () => axios.get(`${API_URL}/staff`).then(res => setStaff(res.data));
  useEffect(() => { if (mode === 'manage') fetchStaff(); }, [mode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => data.append(key, val as string));
    if (file) data.append('profile_pic', file);
    await axios.post(`${API_URL}/staff`, data);
    alert('Staff added successfully!');
    setFormData({ full_name: '', email: '', gender: 'Male', address: '' });
    setFile(null);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure?')) {
      await axios.delete(`${API_URL}/staff/${id}`);
      fetchStaff();
    }
  };

  if (mode === 'add') {
    return (
      <div className="container-fluid">
        <div className="card p-4 mx-auto" style={{ maxWidth: '600px' }}>
          <h3 className="fw-bold mb-4">Add Staff</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3"><label className="form-label">Full Name</label><input type="text" className="form-control" value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} required /></div>
            <div className="mb-3"><label className="form-label">Email</label><input type="email" className="form-control" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required /></div>
            <div className="mb-3"><label className="form-label">Gender</label><select className="form-select" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}><option>Male</option><option>Female</option></select></div>
            <div className="mb-3"><label className="form-label">Profile Picture</label><input type="file" className="form-control" onChange={e => setFile(e.target.files?.[0] || null)} /></div>
            <div className="mb-3"><label className="form-label">Address</label><textarea className="form-control" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} required></textarea></div>
            <button type="submit" className="btn btn-primary w-full">Save Staff</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="card p-4">
        <h3 className="fw-bold mb-4">Manage Staff</h3>
        <table className="table table-hover table-striped">
          <thead><tr><th>ID</th><th>Photo</th><th>Name</th><th>Email</th><th>Action</th></tr></thead>
          <tbody>
            {staff.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td><img src={s.profile_pic ? `/images/${s.profile_pic}` : 'https://cdn-icons-png.flaticon.com/512/149/149071.png'} className="table-img" alt="" /></td>
                <td>{s.full_name}</td>
                <td>{s.email}</td>
                <td><button onClick={() => handleDelete(s.id)} className="btn btn-danger btn-sm"><X size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const StudentManagement = ({ mode }: { mode: 'add' | 'manage' }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [formData, setFormData] = useState({ full_name: '', email: '', gender: 'Male', course_id: '', session_id: '1', address: '' });
  const [file, setFile] = useState<File | null>(null);

  const fetchData = () => {
    axios.get(`${API_URL}/students`).then(res => setStudents(res.data));
    axios.get(`${API_URL}/courses`).then(res => setCourses(res.data));
  };
  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => data.append(key, val as string));
    if (file) data.append('profile_pic', file);
    await axios.post(`${API_URL}/students`, data);
    alert('Student added successfully!');
    setFormData({ full_name: '', email: '', gender: 'Male', course_id: '', session_id: '1', address: '' });
    setFile(null);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure?')) {
      await axios.delete(`${API_URL}/students/${id}`);
      fetchData();
    }
  };

  if (mode === 'add') {
    return (
      <div className="container-fluid">
        <div className="card p-4 mx-auto" style={{ maxWidth: '600px' }}>
          <h3 className="fw-bold mb-4">Add Student</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3"><label className="form-label">Full Name</label><input type="text" className="form-control" value={formData.full_name} onChange={e => setFormData({...formData, full_name: e.target.value})} required /></div>
            <div className="mb-3"><label className="form-label">Email</label><input type="email" className="form-control" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required /></div>
            <div className="row">
              <div className="col-md-6 mb-3"><label className="form-label">Gender</label><select className="form-select" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}><option>Male</option><option>Female</option></select></div>
              <div className="col-md-6 mb-3"><label className="form-label">Course</label><select className="form-select" value={formData.course_id} onChange={e => setFormData({...formData, course_id: e.target.value})} required><option value="">Select Course</option>{courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
            </div>
            <div className="mb-3"><label className="form-label">Profile Picture</label><input type="file" className="form-control" onChange={e => setFile(e.target.files?.[0] || null)} /></div>
            <div className="mb-3"><label className="form-label">Address</label><textarea className="form-control" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} required></textarea></div>
            <button type="submit" className="btn btn-primary w-full">Save Student</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="card p-4">
        <h3 className="fw-bold mb-4">Manage Students</h3>
        <table className="table table-hover table-striped">
          <thead><tr><th>ID</th><th>Photo</th><th>Name</th><th>Email</th><th>Course</th><th>Action</th></tr></thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td><img src={s.profile_pic ? `/images/${s.profile_pic}` : 'https://cdn-icons-png.flaticon.com/512/149/149071.png'} className="table-img" alt="" /></td>
                <td>{s.full_name}</td>
                <td>{s.email}</td>
                <td>{s.course_name}</td>
                <td><button onClick={() => handleDelete(s.id)} className="btn btn-danger btn-sm"><X size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Attendance = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [filter, setFilter] = useState({ date: new Date().toISOString().split('T')[0], course_id: '', subject_id: '' });
  const [students, setStudents] = useState<any[]>([]);
  const [records, setRecords] = useState<any[]>([]);

  useEffect(() => {
    axios.get(`${API_URL}/courses`).then(res => setCourses(res.data));
    axios.get(`${API_URL}/subjects`).then(res => setSubjects(res.data));
  }, []);

  const handleFetch = async () => {
    const res = await axios.get(`${API_URL}/attendance`, { params: filter });
    setStudents(res.data.students);
    const initialRecords = res.data.students.map((s: any) => {
      const existing = res.data.attendance.find((a: any) => a.student_id === s.id);
      return { student_id: s.id, status: existing ? existing.status : 'Present' };
    });
    setRecords(initialRecords);
  };

  const handleSave = async () => {
    await axios.post(`${API_URL}/attendance`, { ...filter, records });
    alert('Attendance saved successfully!');
  };

  return (
    <div className="container-fluid">
      <h3 className="fw-bold mb-4">Manage Attendance</h3>
      <div className="card p-4 mb-4">
        <div className="row align-items-end">
          <div className="col-md-3"><label className="form-label">Date</label><input type="date" className="form-control" value={filter.date} onChange={e => setFilter({...filter, date: e.target.value})} /></div>
          <div className="col-md-3"><label className="form-label">Course</label><select className="form-select" value={filter.course_id} onChange={e => setFilter({...filter, course_id: e.target.value})}><option value="">Select Course</option>{courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div className="col-md-3"><label className="form-label">Subject</label><select className="form-select" value={filter.subject_id} onChange={e => setFilter({...filter, subject_id: e.target.value})}><option value="">Select Subject</option>{subjects.filter(s => s.course_id === Number(filter.course_id)).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
          <div className="col-md-3"><button className="btn btn-primary w-full" onClick={handleFetch}>Fetch Students</button></div>
        </div>
      </div>

      {students.length > 0 && (
        <div className="card p-4">
          <table className="table table-striped">
            <thead><tr><th>ID</th><th>Name</th><th>Status</th></tr></thead>
            <tbody>
              {students.map((s, idx) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.full_name}</td>
                  <td>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="radio" name={`att_${s.id}`} checked={records[idx].status === 'Present'} onChange={() => {
                        const newRecs = [...records]; newRecs[idx].status = 'Present'; setRecords(newRecs);
                      }} />
                      <label className="form-check-label">Present</label>
                    </div>
                    <div className="form-check form-check-inline">
                      <input className="form-check-input" type="radio" name={`att_${s.id}`} checked={records[idx].status === 'Absent'} onChange={() => {
                        const newRecs = [...records]; newRecs[idx].status = 'Absent'; setRecords(newRecs);
                      }} />
                      <label className="form-check-label text-danger">Absent</label>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="btn btn-success" onClick={handleSave}>Save Attendance</button>
        </div>
      )}
    </div>
  );
};

const ManageExams = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [filter, setFilter] = useState({ course_id: '', subject_id: '' });
  const [students, setStudents] = useState<any[]>([]);
  const [scores, setScores] = useState<any[]>([]);

  useEffect(() => {
    axios.get(`${API_URL}/courses`).then(res => setCourses(res.data));
    axios.get(`${API_URL}/subjects`).then(res => setSubjects(res.data));
  }, []);

  const handleFetch = async () => {
    const res = await axios.get(`${API_URL}/exams`, { params: filter });
    setStudents(res.data.students);
    const initialScores = res.data.students.map((s: any) => {
      const existing = res.data.scores.find((sc: any) => sc.student_id === s.id);
      return { student_id: s.id, score: existing ? existing.score : 0 };
    });
    setScores(initialScores);
  };

  const handleSave = async () => {
    await axios.post(`${API_URL}/exams`, { subject_id: filter.subject_id, scores });
    alert('Scores saved successfully!');
  };

  return (
    <div className="container-fluid">
      <h3 className="fw-bold mb-4">Manage Exams</h3>
      <div className="card p-4 mb-4">
        <div className="row align-items-end">
          <div className="col-md-4"><label className="form-label">Course</label><select className="form-select" value={filter.course_id} onChange={e => setFilter({...filter, course_id: e.target.value})}><option value="">Select Course</option>{courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div className="col-md-4"><label className="form-label">Subject</label><select className="form-select" value={filter.subject_id} onChange={e => setFilter({...filter, subject_id: e.target.value})}><option value="">Select Subject</option>{subjects.filter(s => s.course_id === Number(filter.course_id)).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
          <div className="col-md-4"><button className="btn btn-primary w-full" onClick={handleFetch}>Fetch Students</button></div>
        </div>
      </div>
      {students.length > 0 && (
        <div className="card p-4">
          <table className="table table-striped">
            <thead><tr><th>ID</th><th>Name</th><th>Score (0-100)</th></tr></thead>
            <tbody>
              {students.map((s, idx) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.full_name}</td>
                  <td><input type="number" className="form-control" style={{ width: '100px' }} min="0" max="100" value={scores[idx].score} onChange={e => {
                    const newScores = [...scores]; newScores[idx].score = Number(e.target.value); setScores(newScores);
                  }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="btn btn-success" onClick={handleSave}>Save Scores</button>
        </div>
      )}
    </div>
  );
};

const Leaves = ({ user }: { user: User }) => {
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [formData, setFormData] = useState({ date: new Date().toISOString().split('T')[0], message: '' });

  const fetchLeaves = () => {
    const url = user.role === 'superadmin' ? `${API_URL}/leaves` : `${API_URL}/leaves/${user.role}/${user.id}`;
    axios.get(url).then(res => setLeaves(res.data));
  };
  useEffect(fetchLeaves, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post(`${API_URL}/leaves`, { ...formData, user_id: user.id, role: user.role });
    alert('Leave applied successfully!');
    setFormData({ date: new Date().toISOString().split('T')[0], message: '' });
    fetchLeaves();
  };

  const handleStatus = async (id: number, status: string) => {
    await axios.post(`${API_URL}/leaves/status`, { id, status });
    fetchLeaves();
  };

  return (
    <div className="container-fluid">
      <h3 className="fw-bold mb-4">{user.role === 'superadmin' ? 'Leave Requests' : 'Apply Leave'}</h3>
      <div className="row">
        {user.role !== 'superadmin' && (
          <div className="col-md-4">
            <div className="card p-4">
              <h5 className="fw-bold mb-3">New Request</h5>
              <form onSubmit={handleSubmit}>
                <div className="mb-3"><label className="form-label">Date</label><input type="date" className="form-control" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required /></div>
                <div className="mb-3"><label className="form-label">Message</label><textarea className="form-control" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} required></textarea></div>
                <button type="submit" className="btn btn-primary w-full">Submit</button>
              </form>
            </div>
          </div>
        )}
        <div className={user.role === 'superadmin' ? 'col-12' : 'col-md-8'}>
          <div className="card p-4">
            <h5 className="fw-bold mb-3">History</h5>
            <table className="table table-striped">
              <thead><tr><th>ID</th><th>Date</th><th>Message</th><th>Status</th>{user.role === 'superadmin' && <th>Action</th>}</tr></thead>
              <tbody>
                {leaves.map(l => (
                  <tr key={l.id}>
                    <td>{l.id}</td>
                    <td>{l.date}</td>
                    <td>{l.message}</td>
                    <td><span className={`badge badge-pill bg-${l.status === 'Approved' ? 'success' : l.status === 'Declined' ? 'danger' : 'warning'}`}>{l.status}</span></td>
                    {user.role === 'superadmin' && l.status === 'Pending' && (
                      <td>
                        <button onClick={() => handleStatus(l.id, 'Approved')} className="btn btn-success btn-sm me-2">Approve</button>
                        <button onClick={() => handleStatus(l.id, 'Declined')} className="btn btn-danger btn-sm">Decline</button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const Notifications = ({ user }: { user: User }) => {
  const [notifs, setNotifs] = useState<Notification[]>([]);
  const [message, setMessage] = useState('');
  const [type, setType] = useState<'student' | 'staff'>('student');

  const fetchNotifs = () => {
    if (user.role !== 'superadmin') {
      axios.get(`${API_URL}/notifications/${user.role}`).then(res => setNotifs(res.data));
    }
  };
  useEffect(fetchNotifs, [user]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post(`${API_URL}/notifications`, { message, type });
    alert('Notification sent!');
    setMessage('');
  };

  if (user.role === 'superadmin') {
    return (
      <div className="container-fluid">
        <div className="card p-4 mx-auto" style={{ maxWidth: '600px' }}>
          <h3 className="fw-bold mb-4">Send Notification</h3>
          <form onSubmit={handleSend}>
            <div className="mb-3"><label className="form-label">Target Audience</label><select className="form-select" value={type} onChange={e => setType(e.target.value as any)}><option value="student">Students</option><option value="staff">Staff</option></select></div>
            <div className="mb-3"><label className="form-label">Message</label><textarea className="form-control" value={message} onChange={e => setMessage(e.target.value)} required rows={4}></textarea></div>
            <button type="submit" className="btn btn-primary w-full">Send Notification</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <h3 className="fw-bold mb-4">Notifications</h3>
      <div className="card p-4">
        {notifs.map(n => (
          <div key={n.id} className="alert alert-info d-flex align-items-center mb-3">
            <Info className="me-3" />
            <div>
              <div className="fw-bold">{n.message}</div>
              <small className="text-muted">{new Date(n.created_at).toLocaleString()}</small>
            </div>
          </div>
        ))}
        {notifs.length === 0 && <p className="text-center text-muted">No notifications available</p>}
      </div>
    </div>
  );
};

const FeedbackPage = ({ user }: { user: User }) => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [message, setMessage] = useState('');

  const fetchFeedbacks = () => {
    if (user.role === 'superadmin') axios.get(`${API_URL}/feedback`).then(res => setFeedbacks(res.data));
  };
  useEffect(fetchFeedbacks, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post(`${API_URL}/feedback`, { student_id: user.id, message });
    alert('Feedback sent!');
    setMessage('');
  };

  if (user.role === 'student') {
    return (
      <div className="container-fluid">
        <div className="card p-4 mx-auto" style={{ maxWidth: '600px' }}>
          <h3 className="fw-bold mb-4">Send Feedback</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3"><label className="form-label">Message</label><textarea className="form-control" value={message} onChange={e => setMessage(e.target.value)} required rows={5}></textarea></div>
            <button type="submit" className="btn btn-primary w-full">Submit Feedback</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <h3 className="fw-bold mb-4">Student Feedbacks</h3>
      <div className="card p-4">
        <table className="table table-striped">
          <thead><tr><th>ID</th><th>Student</th><th>Message</th><th>Date</th></tr></thead>
          <tbody>
            {feedbacks.map(f => (
              <tr key={f.id}><td>{f.id}</td><td>{f.full_name}</td><td>{f.message}</td><td>{new Date(f.created_at).toLocaleDateString()}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ExamResults = ({ user }: { user: User }) => {
  const [scores, setScores] = useState<any[]>([]);

  useEffect(() => {
    axios.get(`${API_URL}/student/exams/${user.id}`).then(res => {
      setScores(res.data);
    });
  }, [user.id]);

  const barData = {
    labels: scores.map(s => s.subject_name),
    datasets: [{
      label: 'Score',
      data: scores.map(s => s.score),
      backgroundColor: '#ffc107',
    }]
  };

  return (
    <div className="container-fluid">
      <h3 className="fw-bold mb-4">Exam Results</h3>
      {scores.length > 0 ? (
        <>
          <div className="row">
            {scores.map(s => (
              <div key={s.id} className="col-md-3 mb-4">
                <div className="card p-3 score-card">
                  <h6 className="text-muted text-uppercase mb-1">{s.subject_name}</h6>
                  <h3 className="fw-bold mb-0">{s.score}/100</h3>
                </div>
              </div>
            ))}
          </div>
          <div className="card p-4 mt-4">
            <h5 className="fw-bold mb-4">Performance Chart</h5>
            <div className="chart-container">
              <Bar data={barData} options={{ maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } } }} />
            </div>
          </div>
        </>
      ) : (
        <div className="alert alert-warning">No exam scores available</div>
      )}
    </div>
  );
};

const ViewAttendance = ({ user }: { user: User }) => {
  const [attendance, setAttendance] = useState<any[]>([]);

  useEffect(() => {
    if (user.role === 'student') {
      axios.get(`${API_URL}/student/attendance/${user.id}`).then(res => {
        setAttendance(res.data);
      });
    }
  }, [user]);

  return (
    <div className="container-fluid">
      <h3 className="fw-bold mb-4">View Attendance</h3>
      <div className="card p-4">
        <h5 className="fw-bold mb-3">My Attendance History</h5>
        <div className="table-responsive">
          <table className="table table-hover table-striped">
            <thead><tr><th>Date</th><th>Subject</th><th>Status</th></tr></thead>
            <tbody>
              {attendance.map((a, idx) => (
                <tr key={idx}>
                  <td>{a.date}</td>
                  <td>{a.subject_name}</td>
                  <td><span className={`badge bg-${a.status === 'Present' ? 'success' : 'danger'}`}>{a.status}</span></td>
                </tr>
              ))}
              {attendance.length === 0 && <tr><td colSpan={3} className="text-center text-muted">No attendance records found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const CustomerList = () => {
  const [customers, setCustomers] = useState([
    { id: 46163, name: 'Repon', mobile: '01612018710', username: '544', password: '***', zone: 'UP-7', package: '4MB', validity: 'May 2 2025 13:52:37 +0600', status: 'offline' },
    { id: 51469, name: 'oii', mobile: '01715153674', username: '897', password: '***', zone: 'fast 22', package: '4MB', validity: 'May 17 2025 14:11:28 +0600', status: 'online' },
    { id: 59966, name: 'ok', mobile: 'No Mobile', username: '4343', password: '***', zone: 'UP-7', package: '10Mbps', validity: 'May 19 2025 20:54:22 +0600', status: 'online' },
    { id: 60177, name: 'Falo mia', mobile: '01337674318', username: 'Falomia', password: '***', zone: 'UP-7', package: '10Mbps', validity: 'May 23 2025 15:44:24 +0600', status: 'online' },
  ]);

  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">All Customers</h4>
        <div className="d-flex gap-2">
          <div className="input-group" style={{ width: '300px' }}>
            <span className="input-group-text bg-white border-end-0"><Search size={16} /></span>
            <input type="text" className="form-control border-start-0" placeholder="Search customers..." />
          </div>
          <button className="btn btn-outline-secondary d-flex align-items-center gap-2"><Filter size={16} /> Filter</button>
        </div>
      </div>

      <div className="card shadow-sm border-0">
        <div className="table-responsive">
          <table className="table table-hover table-striped align-middle mb-0">
            <thead className="bg-light">
              <tr>
                <th className="ps-4">ID</th>
                <th>NAME & PORT & MOBILE</th>
                <th>USERNAME & PASSWORD & ZONE</th>
                <th className="pe-4">PACKAGE & VALIDITY</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td className="ps-4">
                    <div className="d-flex align-items-center gap-2">
                      <div className={`rounded-circle`} style={{ width: '10px', height: '10px', background: customer.status === 'online' ? '#28a745' : '#dc3545' }}></div>
                      {customer.id}
                    </div>
                  </td>
                  <td>
                    <div className="fw-bold">{customer.name}</div>
                    <div className="small text-muted">{customer.mobile}</div>
                  </td>
                  <td>
                    <div className="fw-bold">{customer.username}</div>
                    <div className="small text-muted">{customer.zone}</div>
                  </td>
                  <td>
                    <div className="fw-bold">{customer.package}</div>
                    <div className="small text-muted">{customer.validity}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const CMS = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('cms_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [notificationsCount, setNotificationsCount] = useState(0);

  useEffect(() => {
    if (user) {
      localStorage.setItem('cms_user', JSON.stringify(user));
      if (user.role === 'superadmin') {
        axios.get(`${API_URL}/leaves`).then(res => {
          setNotificationsCount(res.data.filter((l: any) => l.status === 'Pending').length);
        });
      }
    } else {
      localStorage.removeItem('cms_user');
    }
  }, [user]);

  const handleLogout = () => setUser(null);

  if (!user) return <Login onLogin={setUser} />;

  return (
    <Router>
      <Sidebar user={user} onLogout={handleLogout} notificationsCount={notificationsCount} />
      <div className="main-content">
        <TopNav user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/dashboard" element={
            user.role === 'superadmin' ? <SuperAdminDashboard /> : 
            user.role === 'staff' ? <StaffDashboard user={user} /> : 
            <StudentDashboard user={user} />
          } />
          {user.role === 'superadmin' && (
            <>
              <Route path="/courses" element={<Academic type="courses" />} />
              <Route path="/subjects" element={<Academic type="subjects" />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/add-staff" element={<StaffManagement mode="add" />} />
              <Route path="/manage-staff" element={<StaffManagement mode="manage" />} />
              <Route path="/add-student" element={<StudentManagement mode="add" />} />
              <Route path="/manage-student" element={<StudentManagement mode="manage" />} />
              <Route path="/all-customers" element={<CustomerList />} />
              <Route path="/notifications" element={<Leaves user={user} />} />
              <Route path="/notify-staff" element={<Notifications user={user} />} />
              <Route path="/notify-student" element={<Notifications user={user} />} />
            </>
          )}
          {user.role === 'staff' && (
            <>
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/view-attendance" element={<ViewAttendance user={user} />} />
              <Route path="/manage-exams" element={<ManageExams />} />
              <Route path="/apply-leave" element={<Leaves user={user} />} />
              <Route path="/notifications" element={<Notifications user={user} />} />
            </>
          )}
          {user.role === 'student' && (
            <>
              <Route path="/view-attendance" element={<ViewAttendance user={user} />} />
              <Route path="/exam-results" element={<ExamResults user={user} />} />
              <Route path="/notifications" element={<Notifications user={user} />} />
              <Route path="/apply-leave" element={<Leaves user={user} />} />
              <Route path="/feedback" element={<FeedbackPage user={user} />} />
            </>
          )}
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </Router>
  );
};

export default CMS;
