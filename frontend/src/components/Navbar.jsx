import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <AppBar position="static" sx={{ mb: 4 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          📋 Todo Microservices Dashboard
        </Typography>
        <Box>
          <Button color="inherit" component={Link} to="/admin">
            🔧 Admin Dashboard
          </Button>
          <Button color="inherit" component={Link} to="/user">
            👤 User Dashboard
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
