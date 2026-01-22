
import { Donor, Donation, TransactionStatus, AuditLog, UserRole } from '../types';

// Simulated DB State
class MockDatabase {
  private donors: Donor[] = [];
  private donations: Donation[] = [];
  // Explicitly type the admins array to ensure role is UserRole.ADMIN instead of inferred UserRole
  private admins: Array<{ id: string; fullName: string; email: string; password: string; role: UserRole.ADMIN }> = [
    { id: 'admin-01', fullName: 'Chief Auditor', email: 'admin@araneri.tn.gov.in', password: 'admin', role: UserRole.ADMIN }
  ];

  constructor() {
    // Initial load from storage
    const savedDonors = localStorage.getItem('araneri_donors');
    const savedDonations = localStorage.getItem('araneri_donations');
    if (savedDonors) this.donors = JSON.parse(savedDonors);
    if (savedDonations) this.donations = JSON.parse(savedDonations);
  }

  private persist() {
    localStorage.setItem('araneri_donors', JSON.stringify(this.donors));
    localStorage.setItem('araneri_donations', JSON.stringify(this.donations));
  }

  async createDonor(donor: Omit<Donor, 'id' | 'createdAt'>): Promise<Donor> {
    const newDonor: Donor = {
      ...donor,
      id: `DNR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      createdAt: new Date().toISOString()
    };
    this.donors.push(newDonor);
    this.persist();
    return newDonor;
  }

  getDonorByEmail(email: string) {
    return this.donors.find(d => d.email === email);
  }

  getAdminByEmail(email: string) {
    return this.admins.find(a => a.email === email);
  }

  async createDonation(donation: Omit<Donation, 'id' | 'txnRef' | 'auditTrail'>): Promise<Donation> {
    const txnRef = `TXN-TN-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newDonation: Donation = {
      ...donation,
      id: `DON-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      txnRef,
      auditTrail: [{
        timestamp: new Date().toISOString(),
        action: 'INITIATION',
        actor: donation.donorId,
        details: `Donation of ₹${donation.amount} initiated for ${donation.ngoName}`
      }]
    };
    this.donations.push(newDonation);
    this.persist();
    return newDonation;
  }

  async updateDonationStatus(donationId: string, status: TransactionStatus, log: string): Promise<Donation> {
    const donation = this.donations.find(d => d.id === donationId);
    if (!donation) throw new Error("Donation record not found");
    
    donation.status = status;
    donation.auditTrail.push({
      timestamp: new Date().toISOString(),
      action: status,
      actor: 'SYSTEM_ENGINE',
      details: log
    });
    
    this.persist();
    return donation;
  }

  getDonationsByDonor(donorId: string) {
    return this.donations.filter(d => d.donorId === donorId).sort((a,b) => b.timestamp.localeCompare(a.timestamp));
  }

  getAllDonations() {
    return [...this.donations].sort((a,b) => b.timestamp.localeCompare(a.timestamp));
  }

  getDonorsCount() {
    return this.donors.length;
  }

  getAllDonors() {
    return [...this.donors];
  }
}

export const db = new MockDatabase();
