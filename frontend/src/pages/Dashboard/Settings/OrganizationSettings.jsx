import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Building, Users } from 'lucide-react';
import apiService from '@/services/api';

const OrganizationSettings = () => {
  const navigate = useNavigate();
  const [organization, setOrganization] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orgName, setOrgName] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [orgResponse, membersResponse] = await Promise.all([
          apiService.getOrganization(),
          apiService.getOrganizationMembers(),
        ]);
        setOrganization(orgResponse);
        setOrgName(orgResponse.name);
        setMembers(membersResponse);
      } catch (err) {
        setError(err.message || 'Failed to fetch organization data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleUpdateOrganization = async (e) => {
    e.preventDefault();
    try {
      const updatedOrg = await apiService.updateOrganization(orgName);
      setOrganization(updatedOrg);
      alert('Organization updated successfully!');
    } catch (err) {
      alert('Failed to update organization.');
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
            <Building className="w-5 h-5" />
            Organization Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUpdateOrganization} className="space-y-4">
            <div>
              <label htmlFor="orgName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Organization Name</label>
              <Input
                id="orgName"
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="mt-1"
              />
            </div>
            <Button type="submit">Save Changes</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Members
          </CardTitle>
          <Button onClick={() => navigate("/dashboard/settings/invitations")}>Manage Invitations</Button>
        </CardHeader>
        <CardContent>
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left">Name</th>
                <th className="text-left">Email</th>
                <th className="text-left">Role</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id}>
                  <td>{member.user.full_name}</td>
                  <td>{member.user.email}</td>
                  <td>{member.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default OrganizationSettings;
