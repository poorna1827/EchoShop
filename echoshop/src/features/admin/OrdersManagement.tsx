import { TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody, Button, FormControl, Select, MenuItem } from "@mui/material";
import { useState, useEffect } from "react";
import agent from "../../app/api/agent";
import LoadingComponent from "../../app/layout/LoadingComponent";
import { currencyFormat } from "../../app/util/util";
import { Order } from "../../app/models/order";
import { Link } from "react-router-dom";

export default function OrdersManagement() {
    const [orders, setOrders] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        agent.Orders.getAllOrders()
            .then((orders) => {

                console.log('Fetched orders:', orders);
                setOrders(orders);
            })
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <LoadingComponent message="Loading orders..." />;

    const handleStatusChange = (orderId: string, newStatus: string) => {
        agent.Orders.updateOrder(orderId, { status: newStatus })
            .then(() => {
                // Update the local state to reflect the new status
                setOrders((prevOrders) => {
                    if (!prevOrders) return prevOrders;
                    const updatedArray = prevOrders.array.map((order) => {
                        if (order.orderId === orderId) {
                            return { ...order, status: newStatus };
                        }
                        return order;
                    });
                    return { ...prevOrders, array: updatedArray };
                });
            })
            .catch((error) => console.log(error));
    };

    return (
        <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
            <Table sx={{ minWidth: 650 }} aria-label="orders table">
                <TableHead>
                    <TableRow>
                        <TableCell align="center">Order Id</TableCell>
                        <TableCell align="center">Customer Id</TableCell>
                        <TableCell align="center">Total Amount</TableCell>
                        <TableCell align="center">Date</TableCell>
                        <TableCell align="center">Status</TableCell>
                        <TableCell align="right"></TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {orders?.array.map((order) => (
                        <TableRow key={order.orderId}>

                            <TableCell align="center">{order.orderId}</TableCell>
                            <TableCell align="center">{order.cId}</TableCell>
                            <TableCell align="center">
                                {currencyFormat(order.totalAmount)}
                            </TableCell>
                            <TableCell align="center">
                                {new Date(order.orderDate).toLocaleDateString('en-US', {
                                    month: '2-digit',
                                    day: '2-digit',
                                    year: 'numeric',
                                })}
                            </TableCell>
                            <TableCell align="center">
                                <FormControl fullWidth variant="standard">
                                    <Select
                                        value={order.status}
                                        onChange={(event) =>
                                            handleStatusChange(order.orderId, event.target.value as string)
                                        }
                                    >
                                        {["Delivered", "Shipped", "Confirmed", "Order Received"].map((status) => (
                                            <MenuItem key={status} value={status}>
                                                {status}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </TableCell>
                            <TableCell align="right">
                                <Button component={Link} to={`/orders/${order.orderId}`}>
                                    View
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}