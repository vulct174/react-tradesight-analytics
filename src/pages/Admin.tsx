import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { MainLayout } from '@/components/layout/MainLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { UserTable } from '@/components/admin/UserTable';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Users, Wallet, TrendingUp, Shield } from 'lucide-react';

interface UserWithRole {
  id: string;
  user_id: string;
  email: string;
  full_name: string | null;
  created_at: string;
  role: 'admin' | 'user';
  accounts_count?: number;
}

const Admin = () => {
  const { user, loading, isAdmin } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [users, setUsers] = useState<UserWithRole[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAccounts: 0,
    adminCount: 0
  });

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    } else if (!loading && user && !isAdmin) {
      navigate('/dashboard');
      toast({
        title: 'Access Denied',
        description: 'You do not have permission to access the admin panel.',
        variant: 'destructive'
      });
    }
  }, [user, loading, isAdmin, navigate, toast]);

  useEffect(() => {
    if (user && isAdmin) {
      fetchAdminData();
    }
  }, [user, isAdmin]);

  const fetchAdminData = async () => {
    // Fetch profiles with roles
    const { data: profiles } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    const { data: roles } = await supabase
      .from('user_roles')
      .select('*');

    const { data: accounts } = await supabase
      .from('trading_accounts')
      .select('user_id');

    if (profiles && roles) {
      const usersWithRoles: UserWithRole[] = profiles.map(profile => {
        const userRole = roles.find(r => r.user_id === profile.user_id);
        const userAccounts = accounts?.filter(a => a.user_id === profile.user_id) || [];
        return {
          ...profile,
          role: (userRole?.role as 'admin' | 'user') || 'user',
          accounts_count: userAccounts.length
        };
      });

      setUsers(usersWithRoles);
      setStats({
        totalUsers: profiles.length,
        totalAccounts: accounts?.length || 0,
        adminCount: roles.filter(r => r.role === 'admin').length
      });
    }
  };

  const handleDeleteUser = async (userId: string) => {
    // Note: In production, you'd typically use an edge function with service role
    // to delete from auth.users. For now, we delete the profile which cascades.
    const { error } = await supabase
      .from('profiles')
      .delete()
      .eq('user_id', userId);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete user.',
        variant: 'destructive'
      });
    } else {
      toast({
        title: 'User deleted',
        description: 'The user has been removed.'
      });
      fetchAdminData();
    }
  };

  const handleToggleRole = async (userId: string, currentRole: 'admin' | 'user') => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    
    const { error } = await supabase
      .from('user_roles')
      .update({ role: newRole })
      .eq('user_id', userId);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to update user role.',
        variant: 'destructive'
      });
    } else {
      toast({
        title: 'Role updated',
        description: `User is now ${newRole === 'admin' ? 'an admin' : 'a regular user'}.`
      });
      fetchAdminData();
    }
  };

  if (loading || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-muted-foreground mt-1">Manage users and view platform statistics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatsCard
            title="Total Users"
            value={stats.totalUsers.toString()}
            icon={Users}
            changeType="neutral"
          />
          <StatsCard
            title="Trading Accounts"
            value={stats.totalAccounts.toString()}
            icon={Wallet}
            changeType="neutral"
          />
          <StatsCard
            title="Administrators"
            value={stats.adminCount.toString()}
            icon={Shield}
            changeType="neutral"
          />
        </div>

        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">All Users</h2>
          <UserTable
            users={users}
            onDeleteUser={handleDeleteUser}
            onToggleRole={handleToggleRole}
          />
        </div>
      </div>
    </MainLayout>
  );
};

export default Admin;
