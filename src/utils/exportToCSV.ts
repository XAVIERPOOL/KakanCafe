import { CompletedOrder } from "@/components/OrderHistory";
import { format } from "date-fns";

export const exportOrdersToCSV = (orders: CompletedOrder[]) => {
  if (orders.length === 0) {
    alert("No orders to export");
    return;
  }

  // Prepare CSV content
  const headers = ["Order ID", "Time", "Items", "Quantity", "Payment Method", "Total"];
  const rows = orders.map((order) => {
    const itemsList = order.items
      .map((item) => `${item.name} (${item.quantity})`)
      .join("; ");
    const totalQuantity = order.items.reduce((sum, item) => sum + item.quantity, 0);
    
    return [
      order.id,
      format(order.timestamp, "yyyy-MM-dd HH:mm:ss"),
      itemsList,
      totalQuantity.toString(),
      order.paymentMethod,
      order.total.toFixed(2),
    ];
  });

  // Add summary row
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  rows.push([]);
  rows.push(["SUMMARY", "", "", "", "Total Revenue", totalRevenue.toFixed(2)]);
  rows.push(["", "", "", "", "Total Transactions", orders.length.toString()]);

  // Convert to CSV string
  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
  ].join("\n");

  // Create and download file
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  
  link.setAttribute("href", url);
  link.setAttribute("download", `kakan-cafe-sales-${format(new Date(), "yyyy-MM-dd")}.csv`);
  link.style.visibility = "hidden";
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
