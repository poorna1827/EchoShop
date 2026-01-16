import { AppBar, Badge, IconButton, List, ListItem, Toolbar, Typography, Drawer, Divider, useMediaQuery, useTheme } from "@mui/material";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Menu as MenuIcon, Close as CloseIcon } from "@mui/icons-material";
import { Box } from "@mui/system";
import { useAppSelector } from "../store/configureStore";
import SignedInMenu from "./SignedInMenu";
import { useState } from "react";

// LINKS CONFIGURATION
const midLinks = [
    { title: 'Home', path: '/' },
    { title: 'Catalog', path: '/catalog' },
    { title: 'About', path: '/about' },
]

const rightLinks = [
    { title: 'Login', path: '/login' },
    { title: 'Register', path: '/register' }
]

// STYLES
const navStyles = {
    color: 'inherit',
    textDecoration: 'none',
    typography: 'h6',
    mx: 1.5, // Horizontal spacing between links
    transition: 'color 0.3s ease', // Smooth transition
    '&:hover': {
        color: 'grey.400' // Subtle grey on hover
    },
    '&.active': {
        color: '#29b6f6', // A bright, electric blue for the active state
        fontWeight: 'bold'
    }
}

const mobileNavStyles = {
    color: 'inherit',
    textDecoration: 'none',
    typography: 'body1',
    py: 1.5,
    px: 2,
    width: '100%',
    transition: 'background-color 0.3s ease',
    '&:hover': {
        backgroundColor: 'rgba(255,255,255,0.1)'
    },
    '&.active': {
        color: '#29b6f6',
        fontWeight: 'bold'
    }
}

const logoStyle = {
    color: 'inherit',
    textDecoration: 'none',
    typography: 'h6',
    fontWeight: 'bold',
    mr: 2,
    letterSpacing: 1
}

export default function Header() {
    const { basket } = useAppSelector(state => state.basket);
    const { user } = useAppSelector(state => state.account);
    const itemCount = basket?.items.reduce((sum, item) => sum + item.quantity, 0);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [drawerOpen, setDrawerOpen] = useState(false);

    const handleDrawerToggle = () => {
        setDrawerOpen(!drawerOpen);
    };

    const drawer = (
        <Box sx={{ width: 280, backgroundColor: '#1a1a1a', height: '100%', color: 'white' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>ECOSHOP</Typography>
                <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
                    <CloseIcon />
                </IconButton>
            </Box>
            <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />

            <List>
                {midLinks.map(({ title, path }) => (
                    <ListItem
                        component={NavLink}
                        to={path}
                        key={path}
                        sx={mobileNavStyles}
                        onClick={handleDrawerToggle}
                    >
                        {title.toUpperCase()}
                    </ListItem>
                ))}

                {user && user.role === 'Admin' && (
                    <>
                        <ListItem component={NavLink} to={'/inventory'} sx={mobileNavStyles} onClick={handleDrawerToggle}>
                            INVENTORY
                        </ListItem>
                        <ListItem component={NavLink} to={'/order/status'} sx={mobileNavStyles} onClick={handleDrawerToggle}>
                            ORDERS
                        </ListItem>
                    </>
                )}
            </List>

            <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />

            {!user && (
                <List>
                    {rightLinks.map(({ title, path }) => (
                        <ListItem
                            component={NavLink}
                            to={path}
                            key={path}
                            sx={mobileNavStyles}
                            onClick={handleDrawerToggle}
                        >
                            {title.toUpperCase()}
                        </ListItem>
                    ))}
                </List>
            )}
        </Box>
    );

    return (
        <AppBar
            position='static'
            sx={{
                mb: 4,
                backgroundColor: '#1a1a1a',
                backgroundImage: 'none'
            }}
        >
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                {/* --- MOBILE MENU BUTTON --- */}
                {isMobile && (
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                    >
                        <MenuIcon />
                    </IconButton>
                )}

                {/* --- LOGO SECTION --- */}
                <Box display='flex' alignItems='center'>
                    <Typography
                        variant="h6"
                        component={Link}
                        to='/'
                        sx={logoStyle}
                    >
                        ECOSHOP
                    </Typography>
                </Box>

                {/* --- CENTER LINKS (Desktop only) --- */}
                {!isMobile && (
                    <List sx={{ display: 'flex' }}>
                        {midLinks.map(({ title, path }) => (
                            <ListItem
                                component={NavLink}
                                to={path}
                                key={path}
                                sx={navStyles}
                            >
                                {title.toUpperCase()}
                            </ListItem>
                        ))}

                        {user && user.role === 'Admin' && (
                            <>
                                <ListItem component={NavLink} to={'/inventory'} sx={navStyles}>
                                    INVENTORY
                                </ListItem>
                                <ListItem component={NavLink} to={'/order/status'} sx={navStyles}>
                                    ORDERS
                                </ListItem>
                            </>
                        )}
                    </List>
                )}

                {/* --- RIGHT ACTIONS --- */}
                <Box display='flex' alignItems='center'>
                    <IconButton
                        component={Link}
                        to='/basket'
                        size='large'
                        edge='start'
                        color='inherit'
                        sx={{ mr: isMobile ? 0 : 2 }}
                    >
                        <Badge badgeContent={itemCount} color="secondary">
                            <ShoppingCart />
                        </Badge>
                    </IconButton>

                    {!isMobile && (
                        user ? (
                            <SignedInMenu />
                        ) : (
                            <List sx={{ display: 'flex' }}>
                                {rightLinks.map(({ title, path }) => (
                                    <ListItem
                                        component={NavLink}
                                        to={path}
                                        key={path}
                                        sx={navStyles}
                                    >
                                        {title.toUpperCase()}
                                    </ListItem>
                                ))}
                            </List>
                        )
                    )}

                    {isMobile && user && <SignedInMenu />}
                </Box>

            </Toolbar>

            {/* --- MOBILE DRAWER --- */}
            <Drawer
                variant="temporary"
                open={drawerOpen}
                onClose={handleDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: 'block', md: 'none' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 },
                }}
            >
                {drawer}
            </Drawer>
        </AppBar>
    )
}