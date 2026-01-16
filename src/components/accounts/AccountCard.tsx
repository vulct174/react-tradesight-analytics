import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Wallet, MoreVertical, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface AccountCardProps {
  id: string;
  accountName: string;
  broker: string;
  accountType: string;
  balance: number;
  isConnected: boolean;
  onDelete: (id: string) => void;
}

const brokerNames: Record<string, string> = {
  binance: 'Binance',
  coinbase: 'Coinbase',
  kraken: 'Kraken',
  interactive_brokers: 'Interactive Brokers',
  td_ameritrade: 'TD Ameritrade',
  robinhood: 'Robinhood',
  other: 'Other'
};

export const AccountCard = ({
  id,
  accountName,
  broker,
  accountType,
  balance,
  isConnected,
  onDelete
}: AccountCardProps) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(value);
  };

  return (
    <Card className="group hover:shadow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Wallet className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-base">{accountName}</CardTitle>
            <p className="text-sm text-muted-foreground">{brokerNames[broker] || broker}</p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem 
              className="text-destructive focus:text-destructive"
              onClick={() => onDelete(id)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete Account
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-foreground">{formatCurrency(balance)}</p>
            <div className="flex gap-2 mt-2">
              <Badge variant="outline" className="capitalize">
                {accountType}
              </Badge>
              <Badge 
                variant="outline" 
                className={cn(
                  isConnected ? 'border-primary text-primary' : 'border-muted-foreground'
                )}
              >
                {isConnected ? 'Connected' : 'Disconnected'}
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
