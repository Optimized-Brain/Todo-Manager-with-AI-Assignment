"use client";

import { useState, useEffect } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { TaskItem } from './TaskItem';
import { Separator } from './ui/separator';

const TaskSchema = z.object({
  id: z.number(),
  text: z.string(),
  completed: z.boolean(),
});
type Task = z.infer<typeof TaskSchema>;

const AddTaskFormSchema = z.object({
  task: z.string().min(1, "Task cannot be empty.").max(200, "Task is too long."),
});

export function TodoList() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const storedTasks = localStorage.getItem('simpletik-tasks');
    if (storedTasks) {
      try {
        const parsedTasks = JSON.parse(storedTasks);
        setTasks(z.array(TaskSchema).parse(parsedTasks));
      } catch (error) {
        console.error("Error parsing tasks from localStorage", error);
        localStorage.removeItem('simpletik-tasks');
      }
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0 || localStorage.getItem('simpletik-tasks')) {
        localStorage.setItem('simpletik-tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  const form = useForm<z.infer<typeof AddTaskFormSchema>>({
    resolver: zodResolver(AddTaskFormSchema),
    defaultValues: {
      task: "",
    },
  });

  const addTask = (values: z.infer<typeof AddTaskFormSchema>) => {
    const newTask: Task = {
      id: Date.now(),
      text: values.task,
      completed: false,
    };
    setTasks([newTask, ...tasks]);
    form.reset();
  };

  const toggleComplete = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      ).sort((a, b) => (a.completed === b.completed) ? 0 : a.completed ? 1 : -1)
    );
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const completedTasks = tasks.filter(task => task.completed);
  const pendingTasks = tasks.filter(task => !task.completed);

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">My Tasks</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(addTask)} className="flex items-start gap-2 mb-6">
            <FormField
              control={form.control}
              name="task"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <Input placeholder="Add a new task..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="bg-accent hover:bg-accent/90">Add Task</Button>
          </form>
        </Form>
        <div className="space-y-2">
          {tasks.length === 0 ? (
             <p className="text-center text-muted-foreground py-4">No tasks yet. Add one above to get started!</p>
          ) : (
            <>
              {pendingTasks.map((task) => (
                <TaskItem key={task.id} task={task} onToggleComplete={toggleComplete} onRemove={removeTask} />
              ))}
              {completedTasks.length > 0 && pendingTasks.length > 0 && <Separator className="my-4" />}
              {completedTasks.map((task) => (
                <TaskItem key={task.id} task={task} onToggleComplete={toggleComplete} onRemove={removeTask} />
              ))}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
