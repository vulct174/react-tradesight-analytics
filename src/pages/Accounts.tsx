import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { MainLayout } from '@/components/layout/MainLayout';
import { AccountCard } from '@/components/accounts/AccountCard';
import { ConnectAccountModal } from '@/components/accounts/ConnectAccountModal';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Plus, Wallet } from 'lucide-react';

interface TradingAccount {
  id: string;
  account_name: string;
  broker: string;
  account_type: string;
  balance: number;
  is_connected: boolean;
}

const Accounts = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [accounts, setAccounts] = useState<TradingAccount[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchAccounts();
    }
  }, [user]);

  const fetchAccounts = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('trading_accounts')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setAccounts(data as TradingAccount[]);
    }
  };

  const handleDeleteAccount = async (id: string) => {
    const { error } = await supabase
      .from('trading_accounts')
      .delete()
      .eq('id', id);

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete account.',
        variant: 'destructive'
      });
    } else {
      toast({
        title: 'Account deleted',
        description: 'The trading account has been removed.'
      });
      fetchAccounts();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Trading Accounts</h1>
            <p className="text-muted-foreground mt-1">Manage your connected trading accounts</p>
          </div>
          <Button onClick={() => setModalOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Connect Account
          </Button>
        </div>

        {accounts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <Wallet className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">No accounts yet</h2>
            <p className="text-muted-foreground mb-6">Connect your first trading account to get started</p>
            <Button onClick={() => setModalOpen(true)}>Connect Account</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accounts.map((account) => (
              <AccountCard
                key={account.id}
                id={account.id}
                accountName={account.account_name}
                broker={account.broker}
                accountType={account.account_type}
                balance={Number(account.balance)}
                isConnected={account.is_connected}
                onDelete={handleDeleteAccount}
              />
            ))}
          </div>
        )}
      </div>

      <ConnectAccountModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={fetchAccounts}
      />
    </MainLayout>
  );
};

export default Accounts;
