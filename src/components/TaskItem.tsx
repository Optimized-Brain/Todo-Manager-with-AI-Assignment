"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Task = {
  id: number;
  text: string;
  completed: boolean;
};

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: number) => void;
  onRemove: (id: number) => void;
}

export function TaskItem({ task, onToggleComplete, onRemove }: TaskItemProps) {
  return (
    <div className="flex items-center gap-4 p-3 rounded-lg transition-colors hover:bg-secondary/50">
      <Checkbox
        id={`task-${task.id}`}
        checked={task.completed}
        onCheckedChange={() => onToggleComplete(task.id)}
        aria-label={task.completed ? "Mark task as incomplete" : "Mark task as complete"}
      />
      <label
        htmlFor={`task-${task.id}`}
        className={cn(
          "flex-grow cursor-pointer text-foreground",
          task.completed && "line-through text-muted-foreground"
        )}
      >
        {task.text}
      </label>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onRemove(task.id)}
        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8"
        aria-label={`Delete task: ${task.text}`}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
