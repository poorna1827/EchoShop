import { AppBar, Badge, IconButton, List, ListItem, Toolbar, Typography } from "@mui/material";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart } from "@mui/icons-material";
import { Box } from "@mui/system";
import { useAppSelector } from "../store/configureStore";
import SignedInMenu from "./SignedInMenu";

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

    return (
        <AppBar 
            position='static' 
            sx={{ 
                mb: 4,
                // Professional Dark/Neutral Background
                backgroundColor: '#1a1a1a', 
                backgroundImage: 'none' // Removes default MUI gradient for a flat, modern look
            }}
        >
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                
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

                {/* --- CENTER LINKS --- */}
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

                    {/* ADMIN LINKS */}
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

                {/* --- RIGHT ACTIONS --- */}
                <Box display='flex' alignItems='center'>
                    <IconButton 
                        component={Link} 
                        to='/basket' 
                        size='large' 
                        edge='start' 
                        color='inherit' 
                        sx={{ mr: 2 }}
                    >
                        <Badge badgeContent={itemCount} color="secondary">
                            <ShoppingCart />
                        </Badge>
                    </IconButton>

                    {user ? (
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
                    )}
                </Box>

            </Toolbar>
        </AppBar>
    )
}