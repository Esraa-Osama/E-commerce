import { getUserOrders } from '@/apis/getUserOrders.api'
import { IUserOrdersResponse } from '@/interfaces/userOrders.interface'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export default async function allOrdersPage() {
  const userOrders: IUserOrdersResponse = await getUserOrders()

  return (
    <section className="py-20">
      <div className="container mx-auto">
        <Table className="border rounded-md shadow-sm">
          <TableCaption>Your recent orders</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[120px]">Order ID</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Shipping</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Items</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {userOrders.data?.map((order) => (
              <TableRow key={order._id} className="hover:bg-muted/50">
                <TableCell className="font-medium text-sm text-gray-700 dark:text-gray-400">
                  #{order.id}
                </TableCell>

                <TableCell>
                  <div className="text-sm">
                    <p className="font-semibold">{order.user?.name}</p>
                    <p className="text-gray-500 dark:text-gray-400">{order.user?.email}</p>
                  </div>
                </TableCell>

                <TableCell>
                  <div className="text-sm">
                    <p>{order.shippingAddress.details}</p>
                    <p className="text-gray-500 dark:text-gray-400">{order.shippingAddress.city}</p>
                  </div>
                </TableCell>

                <TableCell className="font-semibold">
                  ${order.totalOrderPrice}
                </TableCell>

                <TableCell>
                  <Badge
                    variant={order.paymentMethodType === "cash" ? "secondary" : "default"}
                  >
                    {order.paymentMethodType}
                  </Badge>
                </TableCell>

                <TableCell>
                  <div className="flex flex-col gap-1">
                    <Badge variant={order.isPaid ? "default" : "destructive"}>
                      {order.isPaid ? "Paid" : "Unpaid"}
                    </Badge>
                    <Badge variant={order.isDelivered ? "default" : "outline"}>
                      {order.isDelivered ? "Delivered" : "Pending"}
                    </Badge>
                  </div>
                </TableCell>

                <TableCell>
                  <div className="flex flex-col gap-2">
                    {order.cartItems.map((item) => (
                      <div key={item._id} className="flex items-center gap-2">
                        <Image
                          src={item.product.imageCover}
                          alt={item.product.title}
                          width={35}
                          height={35}
                          className="rounded object-cover border"
                        />
                        <div>
                          <p className="text-sm">{item.product.title.length > 30 ? item.product.title.split(" ").slice(0, 3).join(" ") + "..." : item.product.title}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {item.count} × ${item.price}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  )
}
