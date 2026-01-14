import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import "./ToDo.css";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import ClearIcon from '@mui/icons-material/Clear';
import { useContext } from 'react';
import { useToast } from '../context/ToastContext';
import { useTodo } from '../context/TodoContext';

export default function ToDo({ data, updateTodo, UpdateOpen, setDelete, handleDeleteOpen }) {

    const { Cards, dispatch } = useTodo();
    const { showToast } = useToast();
    function handleClick() {
        dispatch({ type: 'TOGGLE_TODO', payload: data.id });
        showToast(data.completed ? 'Marked as Pending' : 'Marked as Completed');
    }

    const handleClickOpen = () => {
        handleDeleteOpen(data);
    };


    const handleUpdateOpen = () => {
        UpdateOpen(data);
    };


    return (
        <>
            <Card className="Card" sx={{ backgroundColor: data.completed ? '#003a16ff' : '#001c69ff', ":hover": { backgroundColor: data.completed ? '#01250fff' : '#011449ff', boxShadow: '0 0 15px 5px rgba(0, 0, 0, 0.3)' } }}>
                <CardContent>
                    <Grid
                        container
                        spacing={2}
                        alignItems="center"
                        justifyContent="space-between"
                    >
                        <Grid xs="auto">
                            <Typography variant="h6">
                                {data.title}
                            </Typography>
                            <Typography >
                                {data.details}
                            </Typography>
                        </Grid>

                        <Grid xs="auto">
                            <Stack direction="row" spacing={1}>
                                <IconButton
                                    className={`iconButton ${data.completed ? 'red' : 'green'}`}
                                    sx={{ color: data.completed ? 'red' : 'green' }}
                                    onClick={handleClick}
                                >
                                    {data.completed ? <ClearIcon fontSize="small" /> : <CheckIcon fontSize="small" />}
                                </IconButton>


                                <IconButton
                                    className="iconButton blue"
                                    sx={{ color: 'blue' }}
                                    onClick={handleUpdateOpen}
                                >
                                    <EditIcon fontSize="small" />
                                </IconButton>

                                <IconButton
                                    onClick={handleClickOpen}
                                    className="iconButton red"
                                    sx={{ color: 'red' }}
                                >
                                    <DeleteIcon fontSize="small" />
                                </IconButton>
                            </Stack>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </>
    );
}
