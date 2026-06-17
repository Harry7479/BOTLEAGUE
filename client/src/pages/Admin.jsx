import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import registrationService from '../services/registrationService';
import sponsorService from '../services/sponsorService';
import contactService from '../services/contactService';
import API from '../services/api';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { Shield, Users, Trophy, Mail, Calendar, HelpCircle, Loader2, Trash2 } from 'lucide-react';

const Admin = () => {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [sponsors, setSponsors] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [competitions, setCompetitions] = useState([]);

  const [dataLoading, setDataLoading] = useState(true);

  // New Competition Form State
  const [compName, setCompName] = useState('');
  const [compDesc, setCompDesc] = useState('');
  const [compCat, setCompCat] = useState('');
  const [compLoc, setCompLoc] = useState('');
  const [compSize, setCompSize] = useState(5);
  const [compDate, setCompDate] = useState('');
  const [formMsg, setFormMsg] = useState({ type: '', text: '' });
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  const fetchAdminData = async () => {
    if (!user || user.role !== 'admin') return;
    setDataLoading(true);
    try {
      // 1. Fetch Users
      const usersRes = await API.get('/users');
      if (usersRes.data.success) setUsers(usersRes.data.users);

      // 2. Fetch Registrations
      const regRes = await registrationService.getAllRegistrations();
      if (regRes.success) setRegistrations(regRes.registrations);

      // 3. Fetch Sponsors/Ecosystem
      const spRes = await sponsorService.getSponsors();
      if (spRes.success) setSponsors(spRes.sponsors);

      // 4. Fetch Contacts
      const contRes = await contactService.getContacts();
      if (contRes.success) setContacts(contRes.contacts);

      // 5. Fetch Competitions
      const compRes = await registrationService.getCompetitions();
      if (compRes.success) setCompetitions(compRes.competitions);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setDataLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, [user]);

  const handleCreateCompetition = async (e) => {
    e.preventDefault();
    if (!compName || !compDesc || !compCat || !compDate) {
      setFormMsg({ type: 'error', text: 'Please fill in name, description, category, and date.' });
      return;
    }

    setFormLoading(true);
    setFormMsg({ type: '', text: '' });

    try {
      const response = await registrationService.createCompetition({
        name: compName,
        description: compDesc,
        category: compCat,
        location: compLoc || 'TBD',
        maxTeamSize: compSize,
        date: compDate,
      });

      if (response.success) {
        setFormMsg({ type: 'success', text: 'Competition created successfully!' });
        setCompName('');
        setCompDesc('');
        setCompCat('');
        setCompLoc('');
        setCompSize(5);
        setCompDate('');
        fetchAdminData(); // Refresh list
      }
    } catch (err) {
      setFormMsg({
        type: 'error',
        text: err.response?.data?.message || 'Failed to create competition.',
      });
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteCompetition = async (id) => {
    if (window.confirm('Are you sure you want to remove this competition?')) {
      try {
        const res = await registrationService.deleteCompetition(id);
        if (res.success) {
          fetchAdminData();
        }
      } catch (err) {
        alert('Failed to delete competition');
      }
    }
  };

  if (loading || !user || user.role !== 'admin') {
    return (
      <div className="bg-darkBg min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-primaryRed animate-spin" />
      </div>
    );
  }

  const tabs = [
    { id: 'users', label: 'Users', icon: <Users className="h-4 w-4 mr-1.5" /> },
    { id: 'registrations', label: 'Registrations', icon: <Trophy className="h-4 w-4 mr-1.5" /> },
    { id: 'ecosystem', label: 'Ecosystem', icon: <Shield className="h-4 w-4 mr-1.5" /> },
    { id: 'contacts', label: 'Messages', icon: <Mail className="h-4 w-4 mr-1.5" /> },
    { id: 'manage-comps', label: 'Competitions', icon: <Calendar className="h-4 w-4 mr-1.5" /> },
  ];

  return (
    <div className="bg-darkBg min-h-screen flex flex-col justify-between">
      <Navbar />

      <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-8 animate-fade-in">
        {/* Header Block */}
        <div className="bg-darkCard border border-yellow-500/20 p-8 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
          <div className="flex items-center space-x-4">
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/25 rounded-md text-yellow-500">
              <Shield className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider">Admin Control Center</h1>
              <p className="text-xs text-gray-500 font-mono">Manage database collections and event configurations</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded text-xs uppercase tracking-wider font-bold transition-all flex items-center ${
                  activeTab === tab.id
                    ? 'bg-yellow-500 text-black shadow-neonGold'
                    : 'bg-black border border-darkBorder text-gray-400 hover:text-white'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Data Loading Spinner */}
        {dataLoading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="h-8 w-8 text-yellow-500 animate-spin" />
          </div>
        ) : (
          <div className="bg-darkCard border border-darkBorder rounded-lg overflow-hidden p-6">
            
            {/* USERS TAB */}
            {activeTab === 'users' && (
              <div className="space-y-4">
                <h2 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3">Registered Users</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs text-gray-400">
                    <thead>
                      <tr className="border-b border-gray-800 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-black/30">
                        <th className="p-3">ID</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Role</th>
                        <th className="p-3">Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u._id} className="border-b border-gray-950 hover:bg-black/20">
                          <td className="p-3 font-mono">{u._id}</td>
                          <td className="p-3 font-semibold text-white">{u.name}</td>
                          <td className="p-3">{u.email}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${u.role === 'admin' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/25' : 'bg-gray-800 text-gray-400'}`}>
                              {u.role}
                            </span>
                          </td>
                          <td className="p-3">{new Date(u.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* REGISTRATIONS TAB */}
            {activeTab === 'registrations' && (
              <div className="space-y-4">
                <h2 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3">Competition Registrations</h2>
                {registrations.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No competition registrations found.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs text-gray-400">
                      <thead>
                        <tr className="border-b border-gray-800 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-black/30">
                          <th className="p-3">Event</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Team Name</th>
                          <th className="p-3">Registered By</th>
                          <th className="p-3">Contact Email</th>
                          <th className="p-3">Members</th>
                          <th className="p-3">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {registrations.map((r) => (
                          <tr key={r._id} className="border-b border-gray-950 hover:bg-black/20">
                            <td className="p-3 text-white font-semibold">{r.competitionName}</td>
                            <td className="p-3 font-mono">{r.category}</td>
                            <td className="p-3 font-semibold text-primaryRed">{r.teamName}</td>
                            <td className="p-3">{r.registeredBy}</td>
                            <td className="p-3 font-mono">{r.userEmail}</td>
                            <td className="p-3">{r.teamMembers.join(', ') || 'Solo'}</td>
                            <td className="p-3">{new Date(r.registeredAt).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ECOSYSTEM TAB */}
            {activeTab === 'ecosystem' && (
              <div className="space-y-4">
                <h2 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3">Ecosystem Submissions</h2>
                {sponsors.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No ecosystem signup submissions found.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs text-gray-400">
                      <thead>
                        <tr className="border-b border-gray-800 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-black/30">
                          <th className="p-3">Name</th>
                          <th className="p-3">Email</th>
                          <th className="p-3">Location</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Submitted</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sponsors.map((s) => (
                          <tr key={s._id} className="border-b border-gray-950 hover:bg-black/20">
                            <td className="p-3 text-white font-semibold">{s.name}</td>
                            <td className="p-3">{s.email}</td>
                            <td className="p-3 font-semibold">{s.location}</td>
                            <td className="p-3">
                              <span className="bg-primaryRed/10 border border-primaryRed/25 px-2 py-0.5 rounded text-[9px] font-bold uppercase text-primaryRed">
                                {s.category.replace('_', ' ')}
                              </span>
                            </td>
                            <td className="p-3">{new Date(s.createdAt).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* CONTACT MESSAGES TAB */}
            {activeTab === 'contacts' && (
              <div className="space-y-4">
                <h2 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-3">Support & General Messages</h2>
                {contacts.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No contact inquiries found.</p>
                ) : (
                  <div className="space-y-4">
                    {contacts.map((c) => (
                      <div key={c._id} className="bg-black/40 border border-darkBorder p-4 rounded-md space-y-2 text-xs">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-bold text-white text-sm">{c.name}</span>
                            <span className="text-gray-500 font-mono ml-3">({c.email})</span>
                          </div>
                          <span className="text-[10px] text-gray-600 font-mono">
                            {new Date(c.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-gray-500 uppercase">Subject:</span>{' '}
                          <span className="text-white font-semibold">{c.subject}</span>
                        </div>
                        <p className="text-gray-400 border-t border-gray-950 pt-2">{c.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* MANAGE COMPETITIONS TAB */}
            {activeTab === 'manage-comps' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Competition Creation Form */}
                <div className="lg:col-span-5 bg-black/40 border border-darkBorder p-6 rounded-md space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-2">Create New Event</h3>
                  
                  <form onSubmit={handleCreateCompetition} className="space-y-3">
                    {formMsg.text && (
                      <p className={`p-2 rounded text-[10px] ${formMsg.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                        {formMsg.text}
                      </p>
                    )}
                    
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase">Event Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Pune Regionals - Slam"
                        value={compName}
                        onChange={(e) => setCompName(e.target.value)}
                        className="w-full bg-black border border-darkBorder focus:border-yellow-500 text-white px-2.5 py-2 text-xs rounded outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-gray-400 uppercase">Category *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. M4 Minis"
                          value={compCat}
                          onChange={(e) => setCompCat(e.target.value)}
                          className="w-full bg-black border border-darkBorder focus:border-yellow-500 text-white px-2.5 py-2 text-xs rounded outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-gray-400 uppercase">Max Team Size</label>
                        <input
                          type="number"
                          min="1"
                          max="20"
                          value={compSize}
                          onChange={(e) => setCompSize(parseInt(e.target.value))}
                          className="w-full bg-black border border-darkBorder focus:border-yellow-500 text-white px-2.5 py-2 text-xs rounded outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-gray-400 uppercase">Location</label>
                        <input
                          type="text"
                          placeholder="e.g. Pune City Mall"
                          value={compLoc}
                          onChange={(e) => setCompLoc(e.target.value)}
                          className="w-full bg-black border border-darkBorder focus:border-yellow-500 text-white px-2.5 py-2 text-xs rounded outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-gray-400 uppercase">Event Date *</label>
                        <input
                          type="date"
                          required
                          value={compDate}
                          onChange={(e) => setCompDate(e.target.value)}
                          className="w-full bg-black border border-darkBorder focus:border-yellow-500 text-white px-2.5 py-2 text-xs rounded outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase">Description *</label>
                      <textarea
                        required
                        placeholder="Write description/rules here..."
                        rows="3"
                        value={compDesc}
                        onChange={(e) => setCompDesc(e.target.value)}
                        className="w-full bg-black border border-darkBorder focus:border-yellow-500 text-white px-2.5 py-2 text-xs rounded outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formLoading}
                      className="w-full bg-yellow-500 hover:bg-yellow-600 text-black py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-1"
                    >
                      {formLoading ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Creating Event...</span>
                        </>
                      ) : (
                        <span>Publish Event</span>
                      )}
                    </button>
                  </form>
                </div>

                {/* List Competitions with Delete Option */}
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-gray-800 pb-2">Active Arena Events</h3>
                  
                  {competitions.length === 0 ? (
                    <p className="text-gray-500 text-xs text-center py-6">No competitions in database.</p>
                  ) : (
                    <div className="space-y-3">
                      {competitions.map((c) => (
                        <div key={c._id} className="bg-black/40 border border-darkBorder p-4 rounded-md flex justify-between items-center text-xs">
                          <div>
                            <span className="bg-yellow-500/10 border border-yellow-500/25 px-2 py-0.5 rounded text-[8px] font-bold uppercase text-yellow-500 mr-2">
                              {c.category}
                            </span>
                            <span className="font-bold text-white text-sm">{c.name}</span>
                            <div className="text-[10px] text-gray-500 mt-1 font-mono">
                              Date: {new Date(c.date).toLocaleDateString()} | Location: {c.location} | Max Team: {c.maxTeamSize}
                            </div>
                          </div>
                          
                          <button
                            onClick={() => handleDeleteCompetition(c._id)}
                            className="p-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded border border-red-500/20 transition-all duration-300"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Admin;
