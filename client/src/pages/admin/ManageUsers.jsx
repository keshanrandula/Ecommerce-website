import React, { useState } from 'react';
import { toast } from 'react-toastify';
import {
  Users,
  Search,
  Filter,
  ShieldCheck,
  ShieldAlert,
  UserCheck,
  UserX,
  CheckCircle,
  Mail,
  Calendar,
} from 'lucide-react';

/**
 * ManageUsers Component
 * User directory management view allowing administrators to audit shopper and artisan accounts,
 * assign or promote user roles, and suspend/reinstate accounts.
 */
export default function ManageUsers() {
  const [users, setUsers] = useState([
    {
      id: 'usr-101',
      name: 'Kasun Jayasuriya',
      email: 'kasun.j@gmail.com',
      role: 'customer',
      status: 'Active',
      joinedDate: 'Nov 12, 2026',
      ordersCount: 4,
    },
    {
      id: 'usr-102',
      name: 'Sunil Fernando',
      email: 'sunil@kalutarapottery.lk',
      role: 'artisan',
      status: 'Active',
      joinedDate: 'Oct 04, 2026',
      ordersCount: 38,
    },
    {
      id: 'usr-103',
      name: 'Rohini Jayawardena',
      email: 'rohini@dumbaralooms.lk',
      role: 'artisan',
      status: 'Active',
      joinedDate: 'Aug 19, 2026',
      ordersCount: 52,
    },
    {
      id: 'usr-104',
      name: 'Amelia Vance',
      email: 'amelia.vance@ukarts.org',
      role: 'customer',
      status: 'Active',
      joinedDate: 'Nov 02, 2026',
      ordersCount: 2,
    },
    {
      id: 'usr-105',
      name: 'Anula Perera',
      email: 'admin@lankacraft.lk',
      role: 'admin',
      status: 'Active',
      joinedDate: 'Jan 15, 2026',
      ordersCount: 0,
    },
    {
      id: 'usr-106',
      name: 'Malik De Silva',
      email: 'malik.spammer@tempmail.com',
      role: 'customer',
      status: 'Suspended',
      joinedDate: 'Nov 20, 2026',
      ordersCount: 0,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [toastMessage, setToastMessage] = useState(null);

  // Filtered Users
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  // Action: Toggle Account Status
  const handleToggleStatus = (userId, currentStatus, name) => {
    const newStatus = currentStatus === 'Active' ? 'Suspended' : 'Active';
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: newStatus } : u))
    );
    if (newStatus === 'Active') {
      toast.success(`Account for "${name}" reactivated.`);
    } else {
      toast.warn(`Account for "${name}" suspended.`);
    }
  };

  // Action: Switch User Role
  const handleRoleChange = (userId, newRole, name) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
    );
    toast.success(`Updated role for "${name}" to ${newRole.toUpperCase()}.`);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-3 bg-green text-white text-xs font-bold rounded-2xl shadow-md flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-gold" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-white hover:text-gold text-xs">
            ✕
          </button>
        </div>
      )}

      {/* Page Header */}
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

      {/* Search and Role Filter */}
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

      {/* USERS TABLE */}
      <div className="bg-white rounded-3xl border border-cream-dark shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-cream/60 text-brandText-muted uppercase tracking-wider font-bold text-[10px] border-b border-cream">
              <tr>
                <th className="py-4 px-5">User & Email</th>
                <th className="py-4 px-4">Assigned Role</th>
                <th className="py-4 px-4">Activity Status</th>
                <th className="py-4 px-4">Joined Date</th>
                <th className="py-4 px-4">Orders / Crafts</th>
                <th className="py-4 px-5 text-right">Account Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-cream">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-cream/30 transition group">
                  {/* User & Email */}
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

                  {/* Role with Switcher */}
                  <td className="py-4 px-4">
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value, u.name)}
                      className="text-[11px] font-bold border border-cream-dark rounded-xl px-2.5 py-1 bg-white text-brandText focus:outline-none focus:ring-1 focus:ring-terracotta cursor-pointer"
                    >
                      <option value="customer">Customer</option>
                      <option value="artisan">Artisan</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>

                  {/* Status Pill */}
                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        u.status === 'Active'
                          ? 'bg-green/10 text-green border-green/30'
                          : 'bg-rose-100 text-rose-800 border-rose-300'
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>

                  {/* Joined Date */}
                  <td className="py-4 px-4 text-brandText-muted">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-brandText-light shrink-0" />
                      <span>{u.joinedDate}</span>
                    </span>
                  </td>

                  {/* Orders */}
                  <td className="py-4 px-4 font-bold text-brandText">
                    {u.ordersCount} transactions
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-5 text-right">
                    <button
                      onClick={() => handleToggleStatus(u.id, u.status, u.name)}
                      className={`px-3 py-1 rounded-xl text-[10px] font-bold uppercase transition ${
                        u.status === 'Active'
                          ? 'bg-rose-50 hover:bg-rose-100 text-rose-700'
                          : 'bg-green/10 hover:bg-green/20 text-green'
                      }`}
                    >
                      {u.status === 'Active' ? 'Suspend' : 'Reactivate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
