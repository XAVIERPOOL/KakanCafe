import { MenuItem } from "@/data/menuData";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface MenuCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}

export const MenuCard = ({ item, onAdd }: MenuCardProps) => {
  return (
    <Card className="overflow-hidden group cursor-pointer hover:shadow-[var(--shadow-card)] transition-all duration-300 hover:scale-[1.02] border-border/50 bg-card/80 backdrop-blur">
      <div 
        className="relative h-48 overflow-hidden"
        onClick={() => onAdd(item)}
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <Button
          size="icon"
          variant="neon"
          className="absolute bottom-3 right-3 rounded-full"
          onClick={(e) => {
            e.stopPropagation();
            onAdd(item);
          }}
        >
          <Plus className="h-5 w-5" />
        </Button>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-foreground">{item.name}</h3>
          <span className="text-primary font-bold text-lg">₱{item.price}</span>
        </div>
        {item.description && (
          <p className="text-sm text-muted-foreground">{item.description}</p>
        )}
      </div>
    </Card>
  );
};
