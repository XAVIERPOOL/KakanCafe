import drinkCoffee from "@/assets/drink-coffee.jpg";
import specialhalohalo from "@/assets/Special Halo-Halo.jpg";
import freshmangoshake from "@/assets/Fresh Mango Shake.jpg"; 
import icedmatchalatte from "@/assets/Iced Match Latte.jpg";
import icedcoffeelatte from "@/assets/Iced Coffee Latte.jpg";
import crispyPorkChops from "@/assets/Crispy Pork Chops with Rice.jpg";
import CrispyChickenwithRice from "@/assets/Crispy Chicken with Rice.jpg";
import DinuguanwithRice from "@/assets/Dinuguan with Rice.jpg";
import laing from "@/assets/Laing.jpg";
import PancitGuisado from "@/assets/Pancit Guisado.jpg";
import Champorado from "@/assets/Champorado.jpg";
import FrenchFries from "@/assets/French Fries.jpg";
import Pancake from "@/assets/Pancake.jpg";
import mealSandwich from "@/assets/meal-sandwich.jpg";
import dessertCake from "@/assets/dessert-cake.jpg";

export type MenuItem = {
  id: string;
  name: string;
  category: "drinks" | "meals" | "desserts";
  price: number;
  image: string;
  description?: string;
};

export const menuItems: MenuItem[] = [
  // Refreshments
  { id: "1", name: "Special Halo-Halo", price: 129, category: "drinks", image: specialhalohalo },
  { id: "2", name: "Fresh Mango Shake", price: 80, category: "drinks", image: freshmangoshake },
  { id: "3", name: "Iced Matcha Latte", price: 69, category: "drinks", image: icedmatchalatte },
  { id: "4", name: "Iced Coffee Latte", price: 69, category: "drinks", image: icedcoffeelatte },
  
  // Savory Meals
  { id: "5", name: "Crispy Pork Chops with Rice", price: 95, category: "meals", image: crispyPorkChops },
  { id: "6", name: "Crispy Chicken with Rice", price: 65, category: "meals", image: CrispyChickenwithRice },
  { id: "7", name: "Dinuguan with Rice", price: 49, category: "meals", image: DinuguanwithRice },
  { id: "8", name: "Laing", price: 50, category: "meals", image: laing},
  
  // Snack Time
  { id: "9", name: "Pancit Guisado", price: 49, category: "desserts", image: PancitGuisado },
  { id: "10", name: "Champorado", price: 49, category: "desserts", image: Champorado },
  { id: "11", name: "French Fries", price: 69, category: "desserts", image: FrenchFries },
  { id: "12", name: "Pancake", price: 30, category: "desserts", image: Pancake},
];

export const categories = [
  { id: "drinks", label: "Refreshments", icon: "🥤" },
  { id: "meals", label: "Savory Meals", icon: "🍽️" },
  { id: "desserts", label: "Snack Time", icon: "🍟" },
] as const;
