import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MailPlus, Send } from 'lucide-react';
import apiService from '@/services/api';

const Invitations = () => {
  const [invitations, setInvitations] = useState([]);
  const [allWebsites, setAllWebsites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // New invitation form state
  const [invitationType, setInvitationType] = useState('email');
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState('');
  const [defaultRole, setDefaultRole] = useState('user');
  const [expiresInDays, setExpiresInDays] = useState(7);
  const [uses, setUses] = useState(1);
  const [selectedWebsite, setSelectedWebsite] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [invitationsResponse, websitesResponse] = await Promise.all([
          apiService.getInvitations(),
          apiService.getWebsites(),
        ]);
        setInvitations(invitationsResponse);
        setAllWebsites(websitesResponse.results);
        if (websitesResponse.results.length > 0) {
          setSelectedWebsite(websitesResponse.results[0].id);
        }
      } catch (err) {
        setError(err.message || 'Failed to fetch data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCreateInvitation = async (e) => {
    e.preventDefault();
    const invitationData = {
      invitation_type: invitationType,
      email: invitationType === 'email' ? email : undefined,
      title: invitationType === 'universal' ? title : undefined,
      default_role: defaultRole,
      expires_in_days: expiresInDays,
      uses,
      websites: [{ website_id: selectedWebsite, permission_level: 'read' }],
    };

    try {
      const newInvitation = await apiService.createInvitation(invitationData);
      setInvitations((prev) => [newInvitation, ...prev]);
      alert('Invitation created successfully!');
    } catch (err) {
      alert('Failed to create invitation.');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MailPlus className="w-5 h-5" />
            Create Invitation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreateInvitation} className="space-y-4">
            <div>
              <label>Invitation Type</label>
              <select value={invitationType} onChange={(e) => setInvitationType(e.target.value)} className="w-full mt-1 px-4 py-3 rounded-lg border bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="email">Email</option>
                <option value="universal">Universal</option>
              </select>
            </div>
            {invitationType === 'email' ? (
              <div>
                <label>Email</label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            ) : (
              <div>
                <label>Title</label>
                <Input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
            )}
            <div>
              <label>Default Role</label>
              <select value={defaultRole} onChange={(e) => setDefaultRole(e.target.value)} className="w-full mt-1 px-4 py-3 rounded-lg border bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option value="user">User</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label>Expires in (days)</label>
              <Input type="number" value={expiresInDays} onChange={(e) => setExpiresInDays(parseInt(e.target.value, 10))} />
            </div>
            <div>
              <label>Uses</label>
              <Input type="number" value={uses} onChange={(e) => setUses(parseInt(e.target.value, 10))} />
            </div>
            <div>
              <label>Website</label>
              <select value={selectedWebsite} onChange={(e) => setSelectedWebsite(e.target.value)} className="w-full mt-1 px-4 py-3 rounded-lg border bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                {allWebsites.map((website) => (
                  <option key={website.id} value={website.id}>{website.name}</option>
                ))}
              </select>
            </div>
            <Button type="submit" className="flex items-center gap-2">
              <Send className="w-4 h-4" />
              Send Invitation
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Existing Invitations</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left">Email/Title</th>
                <th className="text-left">Type</th>
                <th className="text-left">Role</th>
                <th className="text-left">Expires At</th>
              </tr>
            </thead>
            <tbody>
              {invitations.map((invitation) => (
                <tr key={invitation.id}>
                  <td>{invitation.email || invitation.title}</td>
                  <td>{invitation.invitation_type}</td>
                  <td>{invitation.default_role}</td>
                  <td>{new Date(invitation.expires_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Invitations;
