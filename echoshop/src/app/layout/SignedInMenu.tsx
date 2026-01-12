import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../store/configureStore";
import { Button, Fade, Menu, MenuItem } from "@mui/material";
import { signOut } from "../../features/account/accountSlice";
import { setBasket } from "../../features/basket/basketSlice";
import { Link } from "react-router-dom";
import agent from "../api/agent";
import { toast } from "react-toastify";

export default function SignedInMenu() {
    const dispatch = useAppDispatch();
    const { user } = useAppSelector(state => state.account);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
  
    const handleClick = (event: any) => {
      setAnchorEl(event.currentTarget);
    };
  
    const handleClose = () => {
      setAnchorEl(null);
    };

    const handleLogout = async () => {
      try {
          dispatch(setBasket(null)); // Clear basket state
      } catch (error) {
          console.error("Error clearing the cart:", error);
          toast.error("Failed to clear the cart before logout.");
      } finally {
          dispatch(signOut()); // Sign out the user
      }
  };
  
    return (
      <>
        <Button
          color='inherit'
          onClick={handleClick}
          sx={{ typography: 'h6' }}
        >
          {user?.name}
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          TransitionComponent={Fade}
        >
          <MenuItem component={Link} to= '/orders' onClick={handleClose}>My orders</MenuItem>
          <MenuItem onClick={() => {
                        handleClose(); // Close the menu before logging out
                        handleLogout(); // Call the logout logic
          }}>Logout</MenuItem>
        </Menu>
      </>
    );
  }