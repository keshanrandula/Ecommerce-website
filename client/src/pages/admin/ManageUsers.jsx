import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import { Search, Mail, Calendar } from 'lucide-react';

/**
 * ManageUsers Component
 * User directory management connected to GET /api/admin/users,
 * PATCH /api/admin/users/:id/role, and PATCH /api/admin/users/:id/status.
 */
export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  useEffect(() => {
    let isMounted = true;

    async function loadUsers() {
      try {
        setLoading(true);
        const data = await adminService.getUsers();
        if (isMounted) {
          setUsers(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          toast.error(err.message || 'Failed to load user directory.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadUsers();
    return () => {
      isMounted = false;
    };
  }, []);

  const getId = (u) => u._id || u.id;

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleToggleStatus = async (userId, currentStatus, name) => {
    try {
      const updated = await adminService.toggleUserStatus(userId);
      const nextStatus = updated?.status || (currentStatus === 'Active' ? 'Suspended' : 'Active');
      setUsers((prev) =>
        prev.map((u) => (getId(u) === userId ? { ...u, status: nextStatus } : u))
      );
      if (nextStatus === 'Active') {
        toast.success(`Account for "${name}" reactivated.`);
      } else {
        toast.warn(`Account for "${name}" suspended.`);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to update account status.');
    }
  };

  const handleRoleChange = async (userId, newRole, name) => {
    try {
      await adminService.updateUserRole(userId, newRole);
      setUsers((prev) =>
        prev.map((u) => (getId(u) === userId ? { ...u, role: newRole } : u))
      );
      toast.success(`Updated role for "${name}" to ${newRole.toUpperCase()}.`);
    } catch (err) {
      toast.error(err.message || 'Failed to update user role.');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-terracotta block mb-1">
            Access Governance
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-green tracking-tight">
            User Directory & Permissions
          </h1>
          <p className="text-xs text-brandText-muted mt-0.5">
            Manage collector, artisan studio, and platform moderator accounts and privileges
          </p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-cream-dark shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-brandText-light absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by user name or email..."
            className="w-full pl-10 pr-4 py-2 bg-cream border border-cream-dark rounded-xl text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:ring-terracotta"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {['All', 'customer', 'artisan', 'admin'].map((role) => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition whitespace-nowrap ${
                roleFilter === role
                  ? 'bg-green text-white shadow-sm'
                  : 'bg-cream text-brandText hover:bg-cream-dark border border-cream-dark'
              }`}
            >
              {role === 'customer' ? 'Shoppers' : role === 'artisan' ? 'Artisans' : role === 'admin' ? 'Admins' : 'All Users'}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-cream-dark shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 text-center">
            <div className="w-8 h-8 border-4 border-green/20 border-t-green rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs text-brandText-muted">Loading platform users...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-cream/60 text-brandText-muted uppercase tracking-wider font-bold text-[10px] border-b border-cream">
                <tr>
                  <th className="py-4 px-5">User & Email</th>
                  <th className="py-4 px-4">Assigned Role</th>
                  <th className="py-4 px-4">Activity Status</th>
                  <th className="py-4 px-4">Joined Date</th>
                  <th className="py-4 px-5 text-right">Account Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-cream">
                {filteredUsers.map((u) => {
                  const uid = getId(u);
                  const joined = u.createdAt
                    ? new Date(u.createdAt).toLocaleDateString('en-LK', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : '';
                  const status = u.status || 'Active';
                  return (
                    <tr key={uid} className="hover:bg-cream/30 transition group">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-cream border border-cream-dark text-green font-bold text-xs flex items-center justify-center shrink-0 uppercase">
                            {u.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-brandText text-xs sm:text-sm group-hover:text-green transition">
                              {u.name}
                            </p>
                            <p className="text-[11px] text-brandText-muted flex items-center gap-1">
                              <Mail className="w-3 h-3 text-brandText-light" />
                              <span>{u.email}</span>
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4">
                        <select
                          value={u.role}
                          onChange={(e) => handleRoleChange(uid, e.target.value, u.name)}
                          className="text-[11px] font-bold border border-cream-dark rounded-xl px-2.5 py-1 bg-white text-brandText focus:outline-none focus:ring-1 focus:ring-terracotta cursor-pointer"
                        >
                          <option value="customer">Customer</option>
                          <option value="artisan">Artisan</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>

                      <td className="py-4 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            status === 'Active'
                              ? 'bg-green/10 text-green border-green/30'
                              : 'bg-rose-100 text-rose-800 border-rose-300'
                          }`}
                        >
                          {status}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-brandText-muted">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-brandText-light shrink-0" />
                          <span>{joined}</span>
                        </span>
                      </td>

                      <td className="py-4 px-5 text-right">
                        <button
                          onClick={() => handleToggleStatus(uid, status, u.name)}
                          className={`px-3 py-1 rounded-xl text-[10px] font-bold uppercase transition ${
                            status === 'Active'
                              ? 'bg-rose-50 hover:bg-rose-100 text-rose-700'
                              : 'bg-green/10 hover:bg-green/20 text-green'
                          }`}
                        >
                          {status === 'Active' ? 'Suspend' : 'Reactivate'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
