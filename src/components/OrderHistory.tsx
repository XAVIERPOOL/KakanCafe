import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Clock, CreditCard } from "lucide-react";
import { format } from "date-fns";

export type CompletedOrder = {
  id: string;
  timestamp: Date;
  items: Array<{ name: string; quantity: number; price: number }>;
  total: number;
  paymentMethod: string;
};

type OrderHistoryProps = {
  orders: CompletedOrder[];
  onExport: () => void;
};

export const OrderHistory = ({ orders, onExport }: OrderHistoryProps) => {
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalTransactions = orders.length;

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl">Today's Sales</CardTitle>
          <Button onClick={onExport} variant="cafe" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export to CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-sm text-muted-foreground">Total Revenue</p>
            <p className="text-2xl font-bold text-primary">₱{totalRevenue.toFixed(2)}</p>
          </div>
          <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/20">
            <p className="text-sm text-muted-foreground">Transactions</p>
            <p className="text-2xl font-bold">{totalTransactions}</p>
          </div>
        </div>

        <div className="space-y-2 max-h-[400px] overflow-y-auto">
          <h3 className="font-semibold text-lg">Order History</h3>
          {orders.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No orders yet today</p>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="p-3 rounded-lg border border-border bg-card/50 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {format(order.timestamp, "hh:mm a")}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CreditCard className="h-4 w-4" />
                    {order.paymentMethod}
                  </div>
                </div>
                <div className="space-y-1">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span>
                        {item.quantity}x {item.name}
                      </span>
                      <span>₱{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-border flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-primary">₱{order.total.toFixed(2)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};
