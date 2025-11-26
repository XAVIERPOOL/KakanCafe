import { useState } from "react";
import { menuItems, categories, MenuItem } from "@/data/menuData";
import { MenuCard } from "@/components/MenuCard";
import { OrderCart, CartItem } from "@/components/OrderCart";
import { PaymentModal } from "@/components/PaymentModal";
import { OrderHistory, CompletedOrder } from "@/components/OrderHistory";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Coffee } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { exportOrdersToCSV } from "@/utils/exportToCSV";
import cafeHero from "@/assets/cafe-hero.jpg";
import kakanLogo from "@/assets/kakan-logo.jpg";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("drinks");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showPayment, setShowPayment] = useState(false);
  const [completedOrders, setCompletedOrders] = useState<CompletedOrder[]>([]);
  const [totalDiscount, setTotalDiscount] = useState(0);
  const { toast } = useToast();

  const filteredItems = menuItems.filter(
    (item) =>
      item.category === selectedCategory &&
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1, discount: 0 }];
    });
    toast({
      title: "Added to cart",
      description: `${item.name} added successfully`,
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateDiscount = (id: string, discount: number) => {
    const validDiscount = Math.max(0, Math.min(100, discount));
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, discount: validDiscount } : item))
    );
  };

  const handleTotalDiscountChange = (discount: number) => {
    const validDiscount = Math.max(0, Math.min(100, discount));
    setTotalDiscount(validDiscount);
  };

  const handleCheckout = () => {
    setShowPayment(true);
  };

  const handlePaymentComplete = (paymentMethod: string, amountPaid: number) => {
    const subtotal = cartItems.reduce((sum, item) => {
      const itemTotal = item.price * item.quantity;
      const discountAmount = (itemTotal * item.discount) / 100;
      return sum + (itemTotal - discountAmount);
    }, 0);
    const totalDiscountAmount = (subtotal * totalDiscount) / 100;
    const total = subtotal - totalDiscountAmount;
    
    const newOrder: CompletedOrder = {
      id: `ORD-${Date.now()}`,
      timestamp: new Date(),
      items: cartItems.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      total: total,
      paymentMethod: paymentMethod,
    };
    
    setCompletedOrders((prev) => [...prev, newOrder]);
    
    toast({
      title: "Order Complete!",
      description: `Payment of ₱${amountPaid.toFixed(2)} received via ${paymentMethod}`,
    });
    
    setCartItems([]);
    setTotalDiscount(0);
    setShowPayment(false);
  };

  const handleExportOrders = () => {
    exportOrdersToCSV(completedOrders);
    toast({
      title: "Export Complete!",
      description: "Sales data has been exported to CSV",
    });
  };

  const subtotal = cartItems.reduce((sum, item) => {
    const itemTotal = item.price * item.quantity;
    const discountAmount = (itemTotal * item.discount) / 100;
    return sum + (itemTotal - discountAmount);
  }, 0);
  const totalDiscountAmount = (subtotal * totalDiscount) / 100;
  const total = subtotal - totalDiscountAmount;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Header */}
      <header className="relative h-48 overflow-hidden">
        <img
          src={cafeHero}
          alt="Kakan Cafe"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-3">
              <img src={kakanLogo} alt="Kakan Cafe Logo" className="h-16 w-16 rounded-full object-cover" />
              <h1 className="text-5xl font-bold text-foreground tracking-tight">
                Kakan Cafe
              </h1>
            </div>
            <p className="text-muted-foreground text-lg">Cashier System</p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Menu Section */}
          <div className="xl:col-span-2 space-y-6">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search menu items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 bg-card/50 border-border/50"
              />
            </div>

            {/* Category Tabs */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "cafe" : "outline"}
                  size="lg"
                  onClick={() => setSelectedCategory(category.id)}
                  className="min-w-fit"
                >
                  <span className="mr-2 text-xl">{category.icon}</span>
                  {category.label}
                </Button>
              ))}
            </div>

            {/* Menu Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredItems.map((item) => (
                <MenuCard key={item.id} item={item} onAdd={handleAddToCart} />
              ))}
            </div>
          </div>

          {/* Cart Section */}
          <div className="xl:sticky xl:top-6 xl:h-[calc(100vh-8rem)]">
            <OrderCart
              items={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemove={handleRemoveItem}
              onCheckout={handleCheckout}
              onUpdateDiscount={handleUpdateDiscount}
              totalDiscount={totalDiscount}
              onTotalDiscountChange={handleTotalDiscountChange}
            />
          </div>

          {/* Order History Section */}
          <div className="xl:sticky xl:top-6 xl:h-[calc(100vh-8rem)]">
            <OrderHistory orders={completedOrders} onExport={handleExportOrders} />
          </div>
        </div>
      </div>

      <PaymentModal
        open={showPayment}
        onClose={() => setShowPayment(false)}
        total={total}
        onComplete={handlePaymentComplete}
      />
    </div>
  );
};

export default Index;
