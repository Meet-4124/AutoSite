import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Mail, Building2, CalendarDays, Clock, CheckCircle } from 'lucide-react';
import apiService from '@/services/api';

const ProfilePage = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await apiService.getProfile();
        setUserData(response.user);
      } catch (err) {
        setError(err.detail || err.message || 'Failed to fetch profile data.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">No profile data found.</p>
      </div>
    );
  }

  const getInitials = (name) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 p-4"
    >
      <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
        <CardHeader className="pb-3 text-center">
          <Avatar className="w-24 h-24 mx-auto mb-4">
            <AvatarImage src={userData.profile_picture} alt={userData.full_name} />
            <AvatarFallback>{getInitials(userData.full_name)}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
            {userData.full_name}
          </CardTitle>
          <p className="text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2">
            <Mail className="w-4 h-4" /> {userData.email}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <User className="w-4 h-4" />
              <span>Role: {userData.organization_role || 'N/A'}</span>
            </div>
            {userData.organization_name && (
              <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                <Building2 className="w-4 h-4" />
                <span>Organization: {userData.organization_name}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <CalendarDays className="w-4 h-4" />
              <span>Joined: {new Date(userData.created_at).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <Clock className="w-4 h-4" />
              <span>Last Active: {new Date(userData.last_active_at).toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <CheckCircle className="w-4 h-4" />
              <span>Status: {userData.is_verified ? 'Verified' : 'Unverified'}</span>
            </div>
          </div>

          {/* Placeholder for Edit Profile functionality */}
          <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Edit Profile</h3>
            <p className="text-gray-600 dark:text-gray-400">Profile editing functionality coming soon.</p>
            {/* You would add form fields and an update button here */}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProfilePage;
