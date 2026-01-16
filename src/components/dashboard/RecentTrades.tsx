import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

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

interface RecentTradesProps {
  trades: Trade[];
}

export const RecentTrades = ({ trades }: RecentTradesProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(value);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Trades</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trades.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No trades yet</p>
          ) : (
            trades.map((trade) => (
              <div key={trade.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center',
                    trade.side === 'buy' ? 'bg-primary/10' : 'bg-destructive/10'
                  )}>
                    {trade.side === 'buy' ? (
                      <ArrowUpRight className="w-4 h-4 text-primary" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-destructive" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{trade.symbol}</p>
                    <p className="text-sm text-muted-foreground">
                      {trade.quantity} @ {formatCurrency(trade.entry_price)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  {trade.status === 'closed' && trade.pnl !== undefined ? (
                    <p className={cn(
                      'font-medium',
                      trade.pnl >= 0 ? 'text-primary' : 'text-destructive'
                    )}>
                      {trade.pnl >= 0 ? '+' : ''}{formatCurrency(trade.pnl)}
                    </p>
                  ) : (
                    <Badge variant="outline">Open</Badge>
                  )}
                  <p className="text-sm text-muted-foreground">
                    {new Date(trade.opened_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};
