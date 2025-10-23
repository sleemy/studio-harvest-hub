import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { orders } from "@/lib/data";
import type { Order } from "@/lib/types";
import { cn } from "@/lib/utils";

const getStatusVariant = (status: Order["status"]) => {
  switch (status) {
    case "Pending":
      return "default";
    case "Processing":
      return "secondary";
    case "Shipped":
      return "outline";
    case "Delivered":
      return "default";
    case "Cancelled":
      return "destructive";
    default:
      return "default";
  }
};

export default function OrdersPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-headline font-bold tracking-tight">
          Orders
        </h1>
        <p className="mt-2 text-muted-foreground">
          Manage and track all customer orders.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
          <CardDescription>A list of the most recent orders from your customers.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Product</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <div className="font-medium">{order.buyerName}</div>
                  </TableCell>
                  <TableCell>{order.productName}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={getStatusVariant(order.status)}
                      className={cn(order.status === 'Delivered' && 'bg-green-600 text-white', order.status === 'Pending' && 'bg-yellow-500 text-white')}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{order.orderDate}</TableCell>
                  <TableCell className="text-right">${order.total.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
