import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Wallet, CreditCard, Smartphone, Check } from "lucide-react";

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  total: number;
  onComplete: (paymentMethod: string, amountPaid: number) => void;
}

export const PaymentModal = ({ open, onClose, total, onComplete }: PaymentModalProps) => {
  const [paymentMethod, setPaymentMethod] = useState<string>("cash");
  const [amountPaid, setAmountPaid] = useState<string>(total.toString());

  const handleComplete = () => {
    const paid = parseFloat(amountPaid) || total;
    onComplete(paymentMethod, paid);
  };

  const change = parseFloat(amountPaid) - total;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-card/95 backdrop-blur border-border/50">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Complete Payment</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="bg-secondary/50 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Total Amount</span>
              <span className="text-3xl font-bold text-primary">₱{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="space-y-3">
            <Label>Payment Method</Label>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-secondary/30 cursor-pointer transition-colors">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Wallet className="h-5 w-5 text-primary" />
                  Cash
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-secondary/30 cursor-pointer transition-colors">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex items-center gap-2 cursor-pointer flex-1">
                  <CreditCard className="h-5 w-5 text-accent" />
                  Card
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-secondary/30 cursor-pointer transition-colors">
                <RadioGroupItem value="gcash" id="gcash" />
                <Label htmlFor="gcash" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Smartphone className="h-5 w-5 text-cafe-neon" />
                  GCash
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-3 rounded-lg border border-border hover:bg-secondary/30 cursor-pointer transition-colors">
                <RadioGroupItem value="paymaya" id="paymaya" />
                <Label htmlFor="paymaya" className="flex items-center gap-2 cursor-pointer flex-1">
                  <Smartphone className="h-5 w-5 text-cafe-pink" />
                  PayMaya
                </Label>
              </div>
            </RadioGroup>
          </div>

          {paymentMethod === "cash" && (
            <div className="space-y-2">
              <Label htmlFor="amount">Amount Received</Label>
              <Input
                id="amount"
                type="number"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                className="text-lg"
                step="0.01"
              />
              {change >= 0 && (
                <div className="flex justify-between p-3 bg-secondary/30 rounded-lg">
                  <span className="text-muted-foreground">Change</span>
                  <span className="font-bold text-accent">₱{change.toFixed(2)}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            variant="cafe" 
            onClick={handleComplete}
            disabled={paymentMethod === "cash" && parseFloat(amountPaid) < total}
          >
            <Check className="mr-2 h-5 w-5" />
            Complete Order
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
