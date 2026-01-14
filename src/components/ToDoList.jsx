import * as React from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import ToDo from './ToDo';
import { v4 as id } from 'uuid';
import { Margin, Padding } from '@mui/icons-material';
import { useState, useEffect, useMemo } from 'react';
import { useTodo } from '../context/TodoContext';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { useContext, useReducer } from 'react';
import { useToast } from '../context/ToastContext';
import todoReducer from '../Reducers/TodoReducer';





export default function ToDoList() {
  const [title, settitle] = useState('');
  const [filter, setFilter] = useState('all');
  const [UpdateTodo, setUpdateToDo] = useState({ title: '', details: '' });
  const [open, setOpen] = useState(false);
  const [UpdateData, setUpdateData] = useState(null);
  const [openUpdate, setOpenUpdate] = useState(false);
  const [DeleteData, setDeleteData] = useState(null);
  const { showToast } = useToast();

  const { Cards, dispatch } = useTodo();
  const completedTasks = useMemo(() => Cards.filter(task => task.completed), [Cards]);
  const pendingTasks = useMemo(() => Cards.filter(task => !task.completed), [Cards]);
  const typeTasks = filter === 'completed' ? completedTasks : filter === 'pending' ? pendingTasks : Cards;

  const handleUpdateClose = () => {
    setOpenUpdate(false);
  };
  const handleClose = () => {
    setOpen(false);
  };

  function handleSubmit() {
    const UpdateData2 = { id: UpdateData.id, title: UpdateTodo.title, details: UpdateTodo.details };
    console.log(UpdateData2);
    dispatch({ type: 'UPDATE_TODO', payload: UpdateData2 });
    handleUpdateClose();
    showToast('Task Updated Successfully');
  }
  function handleClickOpen(data) {
    setDeleteData(data);
    setOpen(true);

  }
  const handleUpdateOpen = (data) => {
    setUpdateData(data);
    setUpdateToDo({ title: data.title, details: data.details });
    setOpenUpdate(true);


  };
  function handleDelete() {
    dispatch({ type: 'DELETE_TODO', payload: DeleteData.id });
    showToast('Task Deleted Successfully');
    handleClose();
  }
  const ShowCards = typeTasks.map(task => (
    <ToDo
      key={task.id}
      data={task}
      updateTodo={handleSubmit}
      UpdateOpen={handleUpdateOpen}
      setDelete={setDeleteData}
      handleDeleteOpen={handleClickOpen}
    />
  ));
  function addTask() {
    dispatch({ type: 'ADD_TODO', title: title });
    settitle('');
    showToast('Task Added Successfully');
  }


  function handleFilter(e) {
    setFilter(e.target.value);
  }
  useEffect(() => {
   dispatch({ type: 'SET_TODOS' });
  }, []);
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
            value={UpdateTodo.title}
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
            value={UpdateTodo.details}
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
      <Container maxWidth="sm" sx={{ mt: 4 }}>

        <Card sx={{ minWidth: 275 }}>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              Tasks
            </Typography>
            <Divider sx={{ mb: 3 }} />

            {/* حقل إضافة مهمة جديدة */}
            <Grid container spacing={2} alignItems="center" mt={4} sx={{ paddingBottom: 2 }}>
              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField
                  fullWidth
                  label="Add New Task"
                  variant="outlined"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'white',
                      '& fieldset': { borderColor: '#000000' },
                      '&:hover fieldset': { borderColor: '#000000' },
                      '&.Mui-focused fieldset': {
                        borderColor: '#000000',
                        borderWidth: '2px',
                      },
                    },
                    '& .MuiInputLabel-root': { color: '#000000' },
                    '& .MuiInputLabel-root.Mui-focused': { color: '#000000' },
                    '& .MuiOutlinedInput-input': { color: 'black' },
                  }}
                  value={title}
                  onChange={(e) => settitle(e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    height: '56px', // يساوي ارتفاع الـ TextField تقريباً
                    backgroundColor: '#000000',
                    '&:hover': { backgroundColor: '#333333' },
                    textTransform: 'none',
                    fontSize: '1rem',
                  }}
                  onClick={addTask}
                  disabled={!title.trim()} // تعطيل الزر إذا كان الحقل فارغاً
                >
                  Add Task
                </Button>
              </Grid>
            </Grid>
            {/* Toggle Buttons للفلترة */}
            <ToggleButtonGroup
              exclusive
              aria-label="task filter"
              value={filter}
              onChange={(e) => handleFilter(e)}
              fullWidth
              sx={{ mb: 4 }}
              color="primary"
            >
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="pending">Pending</ToggleButton>
              <ToggleButton value="completed">Completed</ToggleButton>
            </ToggleButtonGroup>

            {/* عرض المهام (هنا هتعدي الفلتر للـ ToDo لو عايز تفلتر فعلاً لاحقاً) */}
            {ShowCards}


          </CardContent>
        </Card>
      </Container>
    </>
  );
}