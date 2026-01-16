import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { MainLayout } from '@/components/layout/MainLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { PnLChart } from '@/components/dashboard/PnLChart';
import { RecentTrades } from '@/components/dashboard/RecentTrades';
import { supabase } from '@/integrations/supabase/client';
import { DollarSign, TrendingUp, TrendingDown, BarChart3, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface Trade {
  id: string;
  symbol: string;
  side: 'buy' | 'sell';
  quantity: number;
  entry_price: number;
  exit_price?: number;
  pnl?: number;
  status: 'open' | 'closed';
  opened_at: string;
}

const Dashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [trades, setTrades] = useState<Trade[]>([]);
  const [accountsCount, setAccountsCount] = useState(0);
  const [totalBalance, setTotalBalance] = useState(0);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    if (!user) return;

    // Fetch accounts
    const { data: accounts } = await supabase
      .from('trading_accounts')
      .select('*')
      .eq('user_id', user.id);

    if (accounts) {
      setAccountsCount(accounts.length);
      setTotalBalance(accounts.reduce((sum, acc) => sum + (Number(acc.balance) || 0), 0));
    }

    // Fetch trades
    const { data: tradesData } = await supabase
      .from('trades')
      .select('*')
      .eq('user_id', user.id)
      .order('opened_at', { ascending: false })
      .limit(10);

    if (tradesData) {
      setTrades(tradesData as Trade[]);
    }
  };

  // Mock data for chart (would come from daily_pnl table in real implementation)
  const chartData = [
    { date: 'Jan 1', pnl: 500, cumulative: 500 },
    { date: 'Jan 5', pnl: -200, cumulative: 300 },
    { date: 'Jan 10', pnl: 800, cumulative: 1100 },
    { date: 'Jan 15', pnl: 400, cumulative: 1500 },
    { date: 'Jan 20', pnl: -100, cumulative: 1400 },
    { date: 'Jan 25', pnl: 600, cumulative: 2000 },
    { date: 'Jan 30', pnl: 300, cumulative: 2300 }
  ];

  const totalPnL = trades
    .filter(t => t.status === 'closed' && t.pnl)
    .reduce((sum, t) => sum + (t.pnl || 0), 0);

  const winRate = trades.filter(t => t.status === 'closed').length > 0
    ? (trades.filter(t => t.status === 'closed' && (t.pnl || 0) > 0).length / 
       trades.filter(t => t.status === 'closed').length) * 100
    : 0;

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
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Track your trading performance</p>
          </div>
          {accountsCount === 0 && (
            <Link to="/accounts">
              <Button>Connect Account</Button>
            </Link>
          )}
        </div>

        {accountsCount === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <BarChart3 className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">No accounts connected</h2>
            <p className="text-muted-foreground mb-6">Connect a trading account to start tracking your performance</p>
            <Link to="/accounts">
              <Button>Connect Your First Account</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatsCard
                title="Total Balance"
                value={`$${totalBalance.toLocaleString()}`}
                icon={DollarSign}
                changeType="neutral"
              />
              <StatsCard
                title="Total P&L"
                value={`${totalPnL >= 0 ? '+' : ''}$${totalPnL.toLocaleString()}`}
                change={totalPnL >= 0 ? 'Profit' : 'Loss'}
                changeType={totalPnL >= 0 ? 'positive' : 'negative'}
                icon={totalPnL >= 0 ? TrendingUp : TrendingDown}
              />
              <StatsCard
                title="Win Rate"
                value={`${winRate.toFixed(1)}%`}
                change={`${trades.filter(t => t.status === 'closed').length} trades`}
                changeType={winRate >= 50 ? 'positive' : 'negative'}
                icon={Target}
              />
              <StatsCard
                title="Connected Accounts"
                value={accountsCount.toString()}
                icon={BarChart3}
                changeType="neutral"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <PnLChart data={chartData} />
              <RecentTrades trades={trades} />
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default Dashboard;
