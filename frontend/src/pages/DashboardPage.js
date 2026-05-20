import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const USERS_DATA = [
  { id: 1, name: 'Michael Holz', email: 'michael.holz@techcorp.com', dateCreated: '04/10/2013', role: 'Admin', status: 'Active', initials: 'MH', color: 'from-blue-500 to-cyan-500' },
  { id: 2, name: 'Paula Wilson', email: 'paula.wilson@mediahub.com', dateCreated: '05/08/2014', role: 'Publisher', status: 'Active', initials: 'PW', color: 'from-purple-500 to-pink-500' },
  { id: 3, name: 'Antonio Moreno', email: 'a.moreno@globalnews.net', dateCreated: '11/05/2015', role: 'Publisher', status: 'Suspended', initials: 'AM', color: 'from-orange-500 to-red-500' },
  { id: 4, name: 'Mary Saveley', email: 'mary.saveley@reviewpro.io', dateCreated: '06/09/2016', role: 'Reviewer', status: 'Active', initials: 'MS', color: 'from-green-500 to-teal-500' },
  { id: 5, name: 'Martin Sommer', email: 'martin.sommer@modportal.com', dateCreated: '12/08/2017', role: 'Moderator', status: 'Inactive', initials: 'MS', color: 'from-yellow-500 to-orange-500' },
  { id: 6, name: 'Laura Pérez', email: 'laura.perez@socialink.co', dateCreated: '03/15/2018', role: 'Editor', status: 'Active', initials: 'LP', color: 'from-pink-500 to-rose-500' },
  { id: 7, name: 'David Kim', email: 'david.kim@devhub.io', dateCreated: '07/22/2019', role: 'Developer', status: 'Active', initials: 'DK', color: 'from-indigo-500 to-blue-500' },
  { id: 8, name: 'Sarah Connor', email: 's.connor@skynet.com', dateCreated: '08/12/2019', role: 'Reviewer', status: 'Suspended', initials: 'SC', color: 'from-red-500 to-rose-600' },
  { id: 9, name: 'John Smith', email: 'john.smith@generic.org', dateCreated: '01/05/2020', role: 'Editor', status: 'Active', initials: 'JS', color: 'from-emerald-400 to-cyan-500' },
  { id: 10, name: 'Elena Gilbert', email: 'elena.g@v-diaries.net', dateCreated: '02/14/2020', role: 'Publisher', status: 'Inactive', initials: 'EG', color: 'from-violet-500 to-purple-500' },
  { id: 11, name: 'Chris Evans', email: 'c.evans@starlight.co', dateCreated: '03/20/2020', role: 'Admin', status: 'Active', initials: 'CE', color: 'from-blue-600 to-indigo-600' },
  { id: 12, name: 'Jessica Alba', email: 'jess.alba@honest.inc', dateCreated: '05/11/2020', role: 'Moderator', status: 'Active', initials: 'JA', color: 'from-fuchsia-500 to-pink-500' },
  { id: 13, name: 'Tom Hardy', email: 'tom.h@venom.corp', dateCreated: '06/30/2020', role: 'Developer', status: 'Suspended', initials: 'TH', color: 'from-zinc-500 to-slate-700' },
  { id: 14, name: 'Emma Stone', email: 'emma.s@lalaland.io', dateCreated: '08/21/2020', role: 'Editor', status: 'Active', initials: 'ES', color: 'from-yellow-400 to-amber-500' },
  { id: 15, name: 'Mark Ruffalo', email: 'm.ruffalo@green.org', dateCreated: '10/05/2020', role: 'Reviewer', status: 'Inactive', initials: 'MR', color: 'from-green-600 to-emerald-600' },
  { id: 16, name: 'Scarlett Johansson', email: 'scarlett@widow.net', dateCreated: '11/12/2020', role: 'Publisher', status: 'Active', initials: 'SJ', color: 'from-red-600 to-orange-500' },
  { id: 17, name: 'Robert Downey Jr.', email: 'rdj@stark.ind', dateCreated: '01/01/2021', role: 'Admin', status: 'Active', initials: 'RD', color: 'from-yellow-600 to-red-600' },
  { id: 18, name: 'Brie Larson', email: 'brie.l@marvel.studio', dateCreated: '02/22/2021', role: 'Moderator', status: 'Suspended', initials: 'BL', color: 'from-blue-400 to-cyan-400' },
  { id: 19, name: 'Paul Rudd', email: 'paul.r@ant.co', dateCreated: '04/18/2021', role: 'Developer', status: 'Active', initials: 'PR', color: 'from-rose-500 to-red-500' },
  { id: 20, name: 'Chadwick Boseman', email: 'c.boseman@wakanda.gov', dateCreated: '05/28/2021', role: 'Editor', status: 'Active', initials: 'CB', color: 'from-indigo-600 to-purple-600' },
  { id: 21, name: 'Tom Holland', email: 'tom.h@webs.net', dateCreated: '07/14/2021', role: 'Reviewer', status: 'Inactive', initials: 'TH', color: 'from-red-500 to-blue-500' },
  { id: 22, name: 'Zendaya', email: 'zendaya@euphoria.tv', dateCreated: '08/30/2021', role: 'Publisher', status: 'Active', initials: 'Z', color: 'from-purple-400 to-pink-500' },
  { id: 23, name: 'Benedict Cumberbatch', email: 'b.cumberbatch@magic.uk', dateCreated: '10/11/2021', role: 'Moderator', status: 'Active', initials: 'BC', color: 'from-emerald-500 to-teal-500' },
  { id: 24, name: 'Elizabeth Olsen', email: 'liz.olsen@witch.org', dateCreated: '12/03/2021', role: 'Developer', status: 'Suspended', initials: 'EO', color: 'from-red-600 to-rose-700' },
  { id: 25, name: 'Anthony Mackie', email: 'a.mackie@falcon.us', dateCreated: '01/15/2022', role: 'Admin', status: 'Active', initials: 'AM', color: 'from-slate-500 to-zinc-600' },
  { id: 26, name: 'Sebastian Stan', email: 'seb.stan@winter.io', dateCreated: '02/28/2022', role: 'Editor', status: 'Inactive', initials: 'SS', color: 'from-sky-500 to-blue-600' },
  { id: 27, name: 'Florence Pugh', email: 'f.pugh@yelena.ru', dateCreated: '04/10/2022', role: 'Reviewer', status: 'Active', initials: 'FP', color: 'from-green-400 to-emerald-500' },
  { id: 28, name: 'Jeremy Renner', email: 'j.renner@hawkeye.com', dateCreated: '06/22/2022', role: 'Publisher', status: 'Suspended', initials: 'JR', color: 'from-purple-600 to-violet-700' },
  { id: 29, name: 'Paul Bettany', email: 'p.bettany@vision.net', dateCreated: '08/08/2022', role: 'Moderator', status: 'Active', initials: 'PB', color: 'from-yellow-400 to-red-400' },
  { id: 30, name: 'Don Cheadle', email: 'don.c@war.machine', dateCreated: '10/14/2022', role: 'Developer', status: 'Active', initials: 'DC', color: 'from-gray-500 to-slate-600' },
  { id: 31, name: 'Gwyneth Paltrow', email: 'gwyneth@goop.co', dateCreated: '12/01/2022', role: 'Admin', status: 'Inactive', initials: 'GP', color: 'from-pink-400 to-rose-400' },
  { id: 32, name: 'Jon Favreau', email: 'j.favreau@happy.ind', dateCreated: '01/20/2023', role: 'Editor', status: 'Active', initials: 'JF', color: 'from-orange-400 to-red-500' },
  { id: 33, name: 'Samuel L. Jackson', email: 'sam.j@shield.gov', dateCreated: '03/05/2023', role: 'Reviewer', status: 'Active', initials: 'SJ', color: 'from-slate-800 to-black' },
  { id: 34, name: 'Cobie Smulders', email: 'cobie.s@hill.gov', dateCreated: '05/18/2023', role: 'Publisher', status: 'Suspended', initials: 'CS', color: 'from-blue-500 to-indigo-500' },
  { id: 35, name: 'Clark Gregg', email: 'c.gregg@coulson.net', dateCreated: '07/30/2023', role: 'Moderator', status: 'Active', initials: 'CG', color: 'from-cyan-500 to-blue-500' },
];

const statusConfig = {
  Active: { dot: 'bg-green-400', text: 'text-green-400', bg: 'bg-green-400/10' },
  Suspended: { dot: 'bg-orange-400', text: 'text-orange-400', bg: 'bg-orange-400/10' },
  Inactive: { dot: 'bg-slate-400', text: 'text-slate-400', bg: 'bg-slate-400/10' },
};

const roleColors = {
  Admin: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
  Publisher: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  Reviewer: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  Moderator: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  Editor: 'text-pink-400 bg-pink-400/10 border-pink-400/20',
  Developer: 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20',
};

const ROWS_PER_PAGE = 5;

const DashboardPage = () => {
  const { user, logout, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState('');
  
  // States for Edit Profile Modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editData, setEditData] = useState({ name: '', email: '', dateOfBirth: '', password: '' });
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const openEditModal = () => {
    // Format Date for HTML Input (YYYY-MM-DD)
    let formattedDate = '';
    if (user?.dateOfBirth) {
      const d = new Date(user.dateOfBirth);
      if (!isNaN(d)) {
        formattedDate = d.toISOString().split('T')[0];
      }
    }

    setEditData({
      name: user?.name || '',
      email: user?.email || '',
      dateOfBirth: formattedDate,
      password: '' // Don't populate password
    });
    setUpdateError('');
    setIsEditModalOpen(true);
  };

  const handleInputChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = async () => {
    if (editData.name.trim().length < 2) return setUpdateError('Name must be at least 2 characters.');
    if (!editData.email.trim().includes('@')) return setUpdateError('Please enter a valid email.');
    if (!editData.dateOfBirth) return setUpdateError('Date of birth is required.');
    if (editData.password && editData.password.length < 6) return setUpdateError('Password must be at least 6 characters.');
    
    try {
      setIsUpdating(true);
      setUpdateError('');
      
      const payload = {
        name: editData.name,
        email: editData.email,
        dateOfBirth: editData.dateOfBirth,
        ...(editData.password && { password: editData.password })
      };

      await updateUserProfile(payload);
      setIsEditModalOpen(false);
    } catch (error) {
      const err = error.response?.data;
      if (err?.errors && err.errors.length > 0) {
        setUpdateError(err.errors[0].message);
      } else {
        setUpdateError(err?.message || 'Failed to update profile');
      }
    } finally {
      setIsUpdating(false);
    }
  };

  const filtered = USERS_DATA.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / ROWS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ROWS_PER_PAGE, currentPage * ROWS_PER_PAGE);

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-slate-900 bg-grid">
      {/* Navbar */}
      <nav className="glass border-b border-slate-700/50 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span
              className="text-white font-bold text-lg tracking-wide"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              AuthApp <span className="text-cyan-400">Dashboard</span>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex items-center gap-3 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/50">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm shadow-cyan-500/20">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </div>
                <span className="text-slate-200 text-sm font-medium mr-1">{user?.name}</span>
              </div>
              
              <button 
                onClick={openEditModal}
                className="text-cyan-400 hover:text-cyan-300 transition-colors border-l border-slate-600/50 pl-3 flex items-center gap-1 text-sm font-medium"
                title="Edit Profile"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                Edit
              </button>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500/50 text-red-400 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Welcome banner */}
        <div className="mb-8 animate-fade-in-up">
          <div className="glass rounded-xl p-6 border border-cyan-500/10 bg-gradient-to-r from-cyan-500/5 to-teal-500/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-cyan-500/25">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <div>
                <p className="text-slate-400 text-sm">Welcome back,</p>
                <h2 className="text-white text-xl font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  {user?.name} <span className="text-cyan-400">👋</span>
                </h2>
                <p className="text-slate-500 text-xs mt-0.5">{user?.email}</p>
              </div>
              <div className="ml-auto hidden md:flex items-center gap-6">
                {[
                  { label: 'Total Users', value: USERS_DATA.length, color: 'text-cyan-400' },
                  { label: 'Active', value: USERS_DATA.filter(u => u.status === 'Active').length, color: 'text-green-400' },
                  { label: 'Suspended', value: USERS_DATA.filter(u => u.status === 'Suspended').length, color: 'text-orange-400' },
                  { label: 'Inactive', value: USERS_DATA.filter(u => u.status === 'Inactive').length, color: 'text-slate-400' }, // ADDED INACTIVE HERE
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className={`text-2xl font-bold ${stat.color}`} style={{ fontFamily: 'Rajdhani, sans-serif' }}>{stat.value}</p>
                    <p className="text-slate-500 text-xs">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Table Card */}
        <div className="glass rounded-xl overflow-hidden border border-slate-700/40 animate-fade-in-up-delay-1">
          <div className="px-6 py-4 border-b border-slate-700/50 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div>
              <h3 className="text-white font-bold text-lg" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                User Management
              </h3>
              <p className="text-slate-500 text-sm mt-0.5">{filtered.length} users found</p>
            </div>
            <div className="relative">
              <svg className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                className="bg-slate-800/60 border border-slate-600/50 rounded-lg pl-9 pr-4 py-2 text-slate-300 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20 transition-all w-56"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-800/40 border-b border-slate-700/30">
                  {['#', 'Name', 'Date Created', 'Role', 'Status', 'Action'].map((h) => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                      No users found matching your search.
                    </td>
                  </tr>
                ) : (
                  paginated.map((u, idx) => {
                    const statusStyle = statusConfig[u.status];
                    return (
                      <tr key={u.id} className="hover:bg-slate-800/30 transition-colors duration-150 group">
                        <td className="px-6 py-4">
                          <span className="text-slate-500 text-sm font-mono">
                            {(currentPage - 1) * ROWS_PER_PAGE + idx + 1}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${u.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-md`}>
                              {u.initials}
                            </div>
                            <div>
                              <p className="text-slate-100 font-semibold text-sm">{u.name}</p>
                              <p className="text-slate-500 text-xs">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-slate-400 text-sm">{u.dateCreated}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold border ${roleColors[u.role] || 'text-slate-400 bg-slate-400/10 border-slate-400/20'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${statusStyle?.bg} ${statusStyle?.text}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${statusStyle?.dot} ${u.status === 'Active' ? 'animate-pulse' : ''}`} />
                            {u.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button className="w-8 h-8 rounded-lg bg-slate-700/60 hover:bg-cyan-500/20 border border-slate-600/50 hover:border-cyan-400/40 text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-all duration-200" title="Edit">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                            </button>
                            <button className="w-8 h-8 rounded-lg bg-slate-700/60 hover:bg-red-500/20 border border-slate-600/50 hover:border-red-400/40 text-slate-400 hover:text-red-400 flex items-center justify-center transition-all duration-200" title="Delete">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-slate-500 text-sm">
                Page <span className="text-slate-300">{currentPage}</span> of <span className="text-slate-300">{totalPages}</span> &middot; Showing <span className="text-slate-300">{paginated.length}</span> of <span className="text-slate-300">{filtered.length}</span> users
              </p>
              <div className="flex items-center gap-1">
                <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1.5 rounded-lg text-sm bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-slate-200 hover:border-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button key={page} onClick={() => setCurrentPage(page)} className={`w-8 h-8 rounded-lg text-sm font-semibold transition-all ${currentPage === page ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-md shadow-cyan-500/25' : 'bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-slate-200 hover:border-slate-600'}`}>
                    {page}
                  </button>
                ))}
                <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1.5 rounded-lg text-sm bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-slate-200 hover:border-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User info card */}
        <div className="mt-6 glass rounded-xl p-5 border border-slate-700/40 animate-fade-in-up-delay-2">
          <h4 className="text-slate-300 font-bold mb-3 text-sm uppercase tracking-wider" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Your Account Details
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Name', value: user?.name },
              { label: 'Email', value: user?.email },
              { label: 'Date of Birth', value: user?.dateOfBirth ? formatDate(user.dateOfBirth) : '—' },
              { label: 'Member Since', value: user?.createdAt ? formatDate(user.createdAt) : '—' },
            ].map((item) => (
              <div key={item.label} className="bg-slate-800/40 rounded-lg p-3 border border-slate-700/30">
                <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">{item.label}</p>
                <p className="text-slate-200 text-sm font-medium truncate">{item.value || '—'}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="glass rounded-xl border border-slate-700/50 p-6 w-full max-w-sm animate-fade-in-up shadow-2xl">
            <h3 className="text-white font-bold text-lg mb-1" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Edit Profile
            </h3>
            <p className="text-slate-400 text-xs mb-5">Update your account details below.</p>
            
            {updateError && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-2.5 rounded-lg text-xs mb-4">
                {updateError}
              </div>
            )}
            
            <div className="space-y-4">
              {/* Name Input */}
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={editData.name}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800/60 border border-slate-600/50 rounded-lg px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20 transition-all"
                  placeholder="e.g. John Doe"
                />
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={editData.email}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800/60 border border-slate-600/50 rounded-lg px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20 transition-all"
                  placeholder="name@company.com"
                />
              </div>

              {/* DOB Input */}
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1 uppercase tracking-wider">Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={editData.dateOfBirth}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800/60 border border-slate-600/50 rounded-lg px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20 transition-all [color-scheme:dark]"
                />
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1 uppercase tracking-wider">New Password</label>
                <input
                  type="password"
                  name="password"
                  value={editData.password}
                  onChange={handleInputChange}
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveProfile()}
                  className="w-full bg-slate-800/60 border border-slate-600/50 rounded-lg px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20 transition-all placeholder-slate-500"
                  placeholder="Leave blank to keep current"
                />
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button 
                onClick={() => setIsEditModalOpen(false)} 
                disabled={isUpdating}
                className="flex-1 bg-slate-700/30 hover:bg-slate-700/50 border border-slate-600/50 text-slate-300 py-2.5 rounded-lg text-sm font-semibold transition-all disabled:opacity-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveProfile}
                disabled={isUpdating}
                className="flex-1 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white py-2.5 rounded-lg text-sm font-semibold shadow-lg shadow-cyan-500/25 transition-all disabled:opacity-50 flex justify-center items-center"
              >
                {isUpdating ? (
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;