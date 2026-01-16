import LoadingComponent from "../../app/layout/LoadingComponent";
import ProductList from "./ProductList";
import { useAppDispatch, useAppSelector } from "../../app/store/configureStore";
import { setPageNumber, setProductParams } from "./catalogSlice";
import { Grid, Paper, Button, Drawer, Box, Typography, IconButton, Divider, useMediaQuery, useTheme } from "@mui/material";
import ProductSearch from "./ProductSearch";
import RadioButtonGroup from "../../app/components/RadioButtonGroup";
import CheckboxButtons from "../../app/components/CheckboxButtons";
import AppPagination from "../../app/components/AppPagination";
import useProducts from "../../app/hooks/useProducts";
import { useState } from "react";
import { FilterList, Close } from "@mui/icons-material";


const sortOptions = [
    { value: 'name', label: 'Alphabetical' },
    { value: 'priceDesc', label: 'Price - High to low' },
    { value: 'price', label: 'Price - Low to high' },
]

export default function Catalog() {
    const { products, brands, types, filtersLoaded, metaData } = useProducts();
    const { productParams } = useAppSelector(state => state.catalog);
    const dispatch = useAppDispatch();

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

    if (!filtersLoaded) return <LoadingComponent message='Loading products...' />

    const filterContent = (
        <>
            <Paper sx={{ mb: 2 }}>
                <ProductSearch />
            </Paper>
            <Paper sx={{ p: 2, mb: 2 }}>
                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>Sort By</Typography>
                <RadioButtonGroup
                    selectedValue={productParams.orderBy}
                    options={sortOptions}
                    onChange={(e) => dispatch(setProductParams({ orderBy: e.target.value }))}
                />
            </Paper>
            <Paper sx={{ p: 2, mb: 2 }}>
                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>Brands</Typography>
                <CheckboxButtons
                    items={brands}
                    checked={productParams.brands}
                    onChange={(checkedItems: string[]) => dispatch(setProductParams({ brands: checkedItems }))}
                />
            </Paper>
            <Paper sx={{ p: 2 }}>
                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>Types</Typography>
                <CheckboxButtons
                    items={types}
                    checked={productParams.types}
                    onChange={(checkedItems: string[]) => dispatch(setProductParams({ types: checkedItems }))}
                />
            </Paper>
        </>
    );

    return (
        <>
            {/* Mobile Filter Button & Drawer */}
            {isMobile && (
                <>
                    <Box sx={{ mb: 2, display: 'flex', gap: 1 }}>
                        <Button
                            variant="outlined"
                            startIcon={<FilterList />}
                            onClick={() => setFilterDrawerOpen(true)}
                            sx={{ flex: 1 }}
                        >
                            Filters & Sort
                        </Button>
                    </Box>

                    <Drawer
                        anchor="left"
                        open={filterDrawerOpen}
                        onClose={() => setFilterDrawerOpen(false)}
                    >
                        <Box sx={{ width: 300, p: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                <Typography variant="h6" fontWeight="bold">Filters</Typography>
                                <IconButton onClick={() => setFilterDrawerOpen(false)}>
                                    <Close />
                                </IconButton>
                            </Box>
                            <Divider sx={{ mb: 2 }} />
                            {filterContent}
                            <Button
                                variant="contained"
                                fullWidth
                                sx={{ mt: 2 }}
                                onClick={() => setFilterDrawerOpen(false)}
                            >
                                Apply Filters
                            </Button>
                        </Box>
                    </Drawer>
                </>
            )}

            <Grid container columnSpacing={4}>
                {/* Desktop Sidebar Filters */}
                {!isMobile && (
                    <Grid item md={3}>
                        {filterContent}
                    </Grid>
                )}

                {/* Products */}
                <Grid item xs={12} md={9}>
                    <ProductList products={products} />
                </Grid>

                {/* Pagination */}
                {!isMobile && <Grid item md={3} />}
                <Grid item xs={12} md={9} sx={{ mb: 2, mt: 2 }}>
                    {metaData &&
                        <AppPagination
                            metaData={metaData}
                            onPageChange={(page: number) => dispatch(setPageNumber({ pageNumber: page }))}
                        />}
                </Grid>
            </Grid>
        </>
    )
}