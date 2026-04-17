import { useParams } from "react-router";
import { useAppDispatch, useAppSelector } from "../hooks/storeHooks"
import { useEffect } from "react";
import { fetchUserById } from "../store/slices/userSlice";
import { Box, CircularProgress, TableContainer, Paper, Table, TableHead, TableRow, TableCell } from "@mui/material";

const UserPage = () => {
    const dispatch = useAppDispatch();
    const { id } = useParams<{id: string}>();
    console.log(id)
    const {users, loadingById} = useAppSelector(state => state.users)
    const user = id ? users[id] : undefined;
    const isLoading = id ? loadingById[id] : false;

    useEffect(() => {
        if(!user){
            if(id)
            dispatch(fetchUserById(id));
        }
    },[id, dispatch])

    if(isLoading){
        return <CircularProgress/>
    }

    if(!user){
        return <h1>User not found</h1>
    }

    if(!user){
        return <h1>User not found</h1>
    }

    return (
    <Box margin="40px auto" padding={4} borderRadius={2}>
        <TableContainer component={Paper}>
            <Table sx={{minwidth: 650}} aria-label="Table showing all user data">
                <TableHead>
                    <TableRow>
                        <TableCell>ID</TableCell>
                        <TableCell align="right">Name</TableCell>
                        <TableCell align="right">Email</TableCell>
                        <TableCell align="right">Roles</TableCell>
                        <TableCell align="right">Permissions</TableCell>
                    </TableRow>
                </TableHead>
                <TableRow>
                    <TableRow key={user.id}>
                        <TableCell component="th" scope="row">{user.id}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.roles.map(role => role.name).join(", ")}</TableCell>
                        <TableCell>{user.roles.flatMap(role => role.permissions).map(permission => permission.name).join(", ")}</TableCell>
                    </TableRow>
                </TableRow>
            </Table>
        </TableContainer>
    </Box>
  )
}

export default UserPage