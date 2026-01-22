
import { AuthSession, UserRole } from '../types';
import { db } from './db';

class AuthService {
  private session: AuthSession | null = null;

  constructor() {
    const saved = localStorage.getItem('araneri_session');
    if (saved) this.session = JSON.parse(saved);
  }

  async login(email: string, pass: string): Promise<AuthSession | null> {
    // Principal Engineer Note: Real app would use bcrypt.compare
    const donor = db.getDonorByEmail(email);
    if (donor && donor.passwordHash === pass) {
      this.session = { user: donor, role: UserRole.DONOR, token: 'fake-jwt-' + Date.now() };
      this.persist();
      return this.session;
    }

    const admin = db.getAdminByEmail(email);
    if (admin && admin.password === pass) {
      // Fix: Map the admin object to match the user structure in AuthSession for admins
      // This solves the 'UserRole' vs 'UserRole.ADMIN' type mismatch at the point of assignment
      this.session = { 
        user: { 
          id: admin.id, 
          fullName: admin.fullName, 
          role: UserRole.ADMIN 
        }, 
        role: UserRole.ADMIN, 
        token: 'admin-token-' + Date.now() 
      };
      this.persist();
      return this.session;
    }

    return null;
  }

  logout() {
    this.session = null;
    localStorage.removeItem('araneri_session');
  }

  getSession() {
    return this.session;
  }

  private persist() {
    if (this.session) {
      localStorage.setItem('araneri_session', JSON.stringify(this.session));
    }
  }
}

export const auth = new AuthService();
