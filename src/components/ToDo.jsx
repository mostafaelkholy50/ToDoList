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
import { TodoContext } from '../context/TodoContext';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useState } from 'react';


export default function ToDo({ data }) {
    const [open, setOpen] = useState(false);
    const [UpdateTodo, setUpdateToDo] = useState({ title: data.title, details: data.details });
    const [openUpdate, setOpenUpdate] = useState(false);
    const { Cards, setCards } = useContext(TodoContext);
    function handleClick() {
        const update = Cards.map(card =>
            card.id === data.id ? { ...card, completed: !card.completed } : card
        );
        setCards(update);
        localStorage.setItem('cards', JSON.stringify(update));
    }

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };
    const handleUpdateOpen = () => {
        setOpenUpdate(true);
    };

    const handleUpdateClose = () => {
        setOpenUpdate(false);
    };

    function handleDelete() {
      const update = Cards.filter(card => card.id !== data.id);
        setCards(update);
        localStorage.setItem('cards', JSON.stringify(update));      
    }
    function handleSubmit() {
      const update = Cards.map(card =>
            card.id === data.id ? { ...card, title: UpdateTodo.title, details: UpdateTodo.details } : card
        );
        setCards(update);
        localStorage.setItem('cards', JSON.stringify(update));
        handleUpdateClose();
    }

    return (
        <>
            <Dialog open={openUpdate} onClose={handleUpdateClose}>
                <DialogTitle>Update Task</DialogTitle>
                <DialogContent>
                        <TextField
                            autoFocus
                            required
                            margin="dense"
                            id="title"
                            name="Title"
                            label="Title"
                            type="text"
                            fullWidth
                            variant="standard"
                            defaultValue={UpdateTodo.title}
                            onChange={(e) => setUpdateToDo({ ...UpdateTodo, title: e.target.value })}
                        />
                        <TextField
                            autoFocus
                            required
                            margin="dense"
                            id="details"
                            name="details"
                            label="Details"
                            type="text"
                            fullWidth
                            variant="standard"
                            defaultValue={UpdateTodo.details}
                            onChange={(e) =>
                                 setUpdateToDo({ ...UpdateTodo, details: e.target.value })}
                        />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleUpdateClose}>Cancel</Button>
                    <Button onClick={handleSubmit}>
                        Update
                    </Button>
                </DialogActions>
            </Dialog>
            {/* */}
            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    Do you want to delete this task?
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        if you delete this task, you will not be able to recover it.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>cancel</Button>
                    <Button onClick={handleDelete} autoFocus>
                        Agree
                    </Button>
                </DialogActions>
            </Dialog>
            <Card className="Card" sx={{ backgroundColor: data.completed ? '#003a16ff' : '#001c69ff', ":hover": {backgroundColor: data.completed ? '#01250fff' : '#011449ff', boxShadow: '0 0 15px 5px rgba(0, 0, 0, 0.3)' } }}>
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
