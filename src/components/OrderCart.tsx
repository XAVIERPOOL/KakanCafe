import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2, CreditCard, Percent } from "lucide-react";
import { MenuItem } from "@/data/menuData";

export type CartItem = MenuItem & { quantity: number; discount: number };

interface OrderCartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
  onUpdateDiscount: (id: string, discount: number) => void;
  totalDiscount: number;
  onTotalDiscountChange: (discount: number) => void;
}

export const OrderCart = ({ items, onUpdateQuantity, onRemove, onCheckout, onUpdateDiscount, totalDiscount, onTotalDiscountChange }: OrderCartProps) => {
  const subtotal = items.reduce((sum, item) => {
    const itemTotal = item.price * item.quantity;
    const discountAmount = (itemTotal * item.discount) / 100;
    return sum + (itemTotal - discountAmount);
  }, 0);
  const totalDiscountAmount = (subtotal * totalDiscount) / 100;
  const total = subtotal - totalDiscountAmount;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Card className="h-full flex flex-col bg-card/90 backdrop-blur border-border/50">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-2xl font-bold text-foreground">Current Order</h2>
        <p className="text-muted-foreground text-sm mt-1">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
            <p className="text-center">No items in cart</p>
            <p className="text-sm text-center mt-2">Add items from the menu</p>
          </div>
        ) : (
          items.map((item) => {
            const itemTotal = item.price * item.quantity;
            const discountAmount = (itemTotal * item.discount) / 100;
            const finalPrice = itemTotal - discountAmount;
            
            return (
              <Card key={item.id} className="p-3 bg-secondary/30 border-border/30">
                <div className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-md object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground truncate">{item.name}</h4>
                    <p className="text-primary font-bold">₱{item.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-7 w-7"
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-7 w-7"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7 ml-auto text-destructive hover:text-destructive"
                        onClick={() => onRemove(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Percent className="h-3 w-3 text-muted-foreground" />
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        value={item.discount}
                        onChange={(e) => onUpdateDiscount(item.id, Number(e.target.value))}
                        className="h-7 w-16 text-xs"
                        placeholder="0"
                      />
                      <span className="text-xs text-muted-foreground">% off</span>
                      {item.discount > 0 && (
                        <span className="text-xs font-semibold text-primary ml-auto">
                          ₱{finalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>

      <div className="p-6 border-t border-border/50 space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-semibold">₱{subtotal.toFixed(2)}</span>
          </div>
          {totalDiscount > 0 && (
            <div className="flex justify-between text-sm text-primary">
              <span>Total Discount ({totalDiscount}%)</span>
              <span>-₱{totalDiscountAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex items-center gap-2 py-2">
            <Percent className="h-4 w-4 text-muted-foreground" />
            <Input
              type="number"
              min="0"
              max="100"
              value={totalDiscount}
              onChange={(e) => onTotalDiscountChange(Number(e.target.value))}
              className="h-8 flex-1"
              placeholder="Total discount %"
            />
          </div>
          <Separator />
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span className="text-primary">₱{total.toFixed(2)}</span>
          </div>
        </div>
        <Button
          size="lg"
          variant="cafe"
          className="w-full"
          disabled={items.length === 0}
          onClick={onCheckout}
        >
          <CreditCard className="mr-2 h-5 w-5" />
          Proceed to Payment
        </Button>
      </div>
    </Card>
  );
};
