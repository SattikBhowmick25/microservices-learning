import React, { useState, useEffect } from "react";
import {
    Container,
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Box,
} from "@mui/material";
import { userApi } from "../../services/statusApi";

const UserDashboard = () => {
    const [todos, setTodos] = useState([]);

    const fetchTodos = async () => {
        const res = await userApi.getTodos();
        setTodos(res.data);
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    const handleStatusChange = async (id, newStatus) => {
        await userApi.updateStatus(id, newStatus);
        fetchTodos();
    };

    return (
        <Container maxWidth="lg" sx={{ mt: 4 }}>
            <Typography variant="h3" gutterBottom>
                👤 User Dashboard
            </Typography>
            <Typography variant="h6" color="text.secondary" gutterBottom>
                View & Update Todo Status (Service: localhost:8002)
            </Typography>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Title</TableCell>
                            <TableCell>Description</TableCell>
                            <TableCell>Current Status</TableCell>
                            <TableCell>Update Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {todos.map((todo) => (
                            <TableRow key={todo.id}>
                                <TableCell>{todo.id}</TableCell>
                                <TableCell>{todo.title}</TableCell>
                                <TableCell>{todo.description}</TableCell>
                                <TableCell>
                                    <Box
                                        sx={{
                                            px: 2,
                                            py: 0.5,
                                            borderRadius: 1,
                                            bgcolor:
                                                todo.status === "completed"
                                                    ? "success.light"
                                                    : todo.status === "rejected"
                                                    ? "error.light"
                                                    : "warning.light",
                                        }}
                                    >
                                        {todo.status}
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <FormControl
                                        size="small"
                                        sx={{ minWidth: 150 }}
                                    >
                                        <InputLabel>Status</InputLabel>
                                        <Select
                                            value={todo.status}
                                            label="Status"
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    todo.id,
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <MenuItem value="pending">
                                                ⏳ Pending
                                            </MenuItem>
                                            <MenuItem value="completed">
                                                ✅ Completed
                                            </MenuItem>
                                            <MenuItem value="rejected">
                                                ❌ Rejected
                                            </MenuItem>
                                        </Select>
                                    </FormControl>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};

export default UserDashboard;
