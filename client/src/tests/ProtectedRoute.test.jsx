import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import ProtectedRoute from '../components/common/ProtectedRoute';

function renderWithAuth(initialPath, allowedRoles, storedUser = null) {
  localStorage.clear();
  if (storedUser) {
    localStorage.setItem('lankacraft_user', JSON.stringify(storedUser));
  }

  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/" element={<div>Home Page</div>} />
          <Route path="/login" element={<div>Customer Login Page</div>} />
          <Route path="/admin" element={<div>Admin Portal Login</div>} />
          <Route element={<ProtectedRoute allowedRoles={allowedRoles} />}>
            <Route path="/artisan/dashboard" element={<div>Artisan Studio</div>} />
            <Route path="/admin/dashboard" element={<div>Admin Console</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );
}

describe('ProtectedRoute Role Guards', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('redirects unauthenticated visitors on artisan routes to /login', () => {
    renderWithAuth('/artisan/dashboard', ['artisan']);
    expect(screen.getByText('Customer Login Page')).toBeInTheDocument();
  });

  it('redirects unauthenticated visitors on admin-only routes to /admin', () => {
    renderWithAuth('/admin/dashboard', ['admin']);
    expect(screen.getByText('Admin Portal Login')).toBeInTheDocument();
  });

  it('redirects customer away from artisan-only routes to /', () => {
    renderWithAuth('/artisan/dashboard', ['artisan'], {
      _id: 'u1',
      name: 'Kasun',
      role: 'customer',
      token: 'test-jwt-token',
    });
    expect(screen.getByText('Home Page')).toBeInTheDocument();
  });

  it('renders protected content when role is authorized', () => {
    renderWithAuth('/admin/dashboard', ['admin'], {
      _id: 'a1',
      name: 'Anula',
      role: 'admin',
      token: 'test-jwt-token',
    });
    expect(screen.getByText('Admin Console')).toBeInTheDocument();
  });
});
