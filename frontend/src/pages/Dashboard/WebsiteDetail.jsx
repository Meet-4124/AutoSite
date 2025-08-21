import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Globe, CheckCircle, Clock, ExternalLink, Trash2, Edit, BarChart2, ShieldCheck } from 'lucide-react';
import apiService from '@/services/api';

const WebsiteDetail = () => {
  const { websiteId } = useParams();
  const navigate = useNavigate();
  const [website, setWebsite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWebsite = async () => {
      try {
        const data = await apiService.getWebsite(websiteId);
        setWebsite(data);
      } catch (err) {
        setError(err.detail || err.message || 'Failed to fetch website details.');
      } finally {
        setLoading(false);
      }
    };

    fetchWebsite();
  }, [websiteId]);

  const getStatusIcon = (is_verified) => {
    return is_verified ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Clock className="w-4 h-4 text-yellow-400" />;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">Loading website details...</p>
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

  if (!website) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-400">Website not found.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 p-4"
    >
      <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
            <Globe className="w-5 h-5" />
            {website.name}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            {getStatusIcon(website.is_verified)}
            <span>{website.is_verified ? 'Verified' : 'Pending Verification'}</span>
          </div>
          <p className="text-gray-700 dark:text-gray-300">URL: <a href={website.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{website.url} <ExternalLink className="inline-block w-3 h-3 ml-1" /></a></p>
          {website.description && <p className="text-gray-700 dark:text-gray-300">Description: {website.description}</p>}
          {website.cms_platform && <p className="text-gray-700 dark:text-gray-300">CMS Platform: {website.cms_platform}</p>}
          {website.cms_api_url && <p className="text-gray-700 dark:text-gray-300">CMS API URL: <a href={website.cms_api_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{website.cms_api_url} <ExternalLink className="inline-block w-3 h-3 ml-1" /></a></p>}
          <p className="text-sm text-gray-500 dark:text-gray-400">Created At: {new Date(website.created_at).toLocaleString()}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Last Updated: {new Date(website.updated_at).toLocaleString()}</p>

          <div className="flex gap-2 mt-4">
            <Button variant="outline" onClick={() => alert('Edit functionality coming soon!')}>
              <Edit className="w-4 h-4 mr-2" /> Edit
            </Button>
            <Button variant="destructive" onClick={() => alert('Delete functionality coming soon!')}>
              <Trash2 className="w-4 h-4 mr-2" /> Delete
            </Button>
            {!website.is_verified && (
              <Button variant="secondary" onClick={() => alert('Verify functionality coming soon!')}>
                <ShieldCheck className="w-4 h-4 mr-2" /> Verify
              </Button>
            )}
            <Button variant="secondary" onClick={() => alert('Performance data coming soon!')}>
              <BarChart2 className="w-4 h-4 mr-2" /> Performance
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Placeholder for Performance Data */}
      <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
        <CardHeader>
          <CardTitle>Performance Data</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-400">Performance charts and data will appear here.</p>
        </CardContent>
      </Card>

      {/* Placeholder for Fact Checks */}
      <Card className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
        <CardHeader>
          <CardTitle>Fact Checks</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-400">Fact check results will appear here.</p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default WebsiteDetail;
