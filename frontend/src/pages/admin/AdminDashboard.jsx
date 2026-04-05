import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper, Box, TextField, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { adminApi } from '../../services/adminApi';

const AdminDashboard = () => {
  const [todos, setTodos] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '', status: 'pending' });

  const fetchTodos = async () => {
    const res = await adminApi.getTodos();
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await adminApi.createTodo(formData);
    setFormData({ title: '', description: '', status: 'pending' });
    fetchTodos();
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h3" gutterBottom>🔧 Admin Dashboard</Typography>
      <Typography variant="h6" color="text.secondary" gutterBottom>
        Create & Manage Todos (Service: localhost:8001)
      </Typography>

      <Paper sx={{ p: 3, mb: 4 }}>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
            multiline
            rows={3}
            sx={{ mb: 2 }}
          />
          <Button type="submit" variant="contained" color="primary" fullWidth>
            ➕ Create Todo
          </Button>
        </Box>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Created At</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {todos.map((todo) => (
              <TableRow key={todo.id}>
                <TableCell>{todo.id}</TableCell>
                <TableCell>{todo.title}</TableCell>
                <TableCell>{todo.description}</TableCell>
                <TableCell>
                  <Box sx={{ 
                    px: 2, py: 0.5, borderRadius: 1, 
                    bgcolor: todo.status === 'completed' ? 'success.light' : 
                             todo.status === 'rejected' ? 'error.light' : 'warning.light' 
                  }}>
                    {todo.status}
                  </Box>
                </TableCell>
                <TableCell>{new Date(todo.created_at).toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default AdminDashboard;