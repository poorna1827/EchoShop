import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody, Button } from "@mui/material";
import LoadingComponent from "../../app/layout/LoadingComponent";
import agent from "../../app/api/agent";
import { Product } from "../../app/models/order";

export default function OrderDetails() {
    const { orderId } = useParams<{ orderId: string }>();
    const [products, setProducts] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        agent.Orders.getProductsByOrderId(orderId!)
            .then((response) => setProducts(response))
            .catch((error) => console.log(error))
            .finally(() => setLoading(false));
    }, [orderId]);

    if (loading) return <LoadingComponent message="Loading products..." />;

    return (
        <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell align="center">Id</TableCell>
                        <TableCell align="center">Product Name</TableCell>
                        <TableCell align="center">Quantity</TableCell>
                        <TableCell align="center">Price</TableCell>
                        <TableCell align="right"></TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {products?.array.map((product) => (
                        <TableRow key={product.pId}>
                            <TableCell align="center">{product.pId}</TableCell>
                            <TableCell align="center">{product.productName}</TableCell>
                            <TableCell align="center">{product.quantity}</TableCell>
                            <TableCell align="center">{product.price}</TableCell>
                            <TableCell align="right">
                                <Button component={Link} to={`/catalog/${product.pId}`}>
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
