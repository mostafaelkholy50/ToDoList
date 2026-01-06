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
import { useState, useEffect } from 'react';
import { TodoContext } from '../context/TodoContext';
import { useContext } from 'react';




export default function ToDoList() {
  const { Cards, setCards } = useContext(TodoContext);
  const [title, settitle] = useState('');
  const [filter, setFilter] = useState('all');

  const completedTasks = Cards.filter(task => task.completed);
  const pendingTasks = Cards.filter(task => !task.completed);
  const typeTasks = filter === 'completed' ? completedTasks : filter === 'pending' ? pendingTasks : Cards;


  const ShowCards=typeTasks.map(task => (
            <ToDo
              key={task.id}
              data={task}

            />
          ));
  function addTask() {
    const newTask = { id: id(), title: title, details: '', completed: false };
    const update = [...Cards, newTask]
    setCards(update);
    localStorage.setItem('cards', JSON.stringify(update));
    settitle('');
  }
  function handleFilter(e) {
    setFilter(e.target.value);
  }
  useEffect(() => {
    const storedCards = localStorage.getItem('cards');
    if (storedCards) {
      try {
        const parsed = JSON.parse(storedCards);
        setCards(parsed);
      } catch (e) {
        console.error("خطأ في قراءة البيانات");
      }
    }
  }, []);


  return (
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
                disabled ={!title.trim()} // تعطيل الزر إذا كان الحقل فارغاً 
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
  );
}