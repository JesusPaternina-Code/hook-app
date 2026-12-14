import * as z from "zod";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TaskState {
  todos: Todo[];
  lenght: number;
  completed: number;
  pending: number;
}

export type TaskAction =
  | { type: `ADD_TODO`; payload: string }
  | { type: `TOGGLE_TODO`; payload: number }
  | { type: `DELETE_TODO`; payload: number };

const TodoSchema = z.object({
  id: z.number(),
  text: z.string(),
  completed: z.boolean(),
});
//CREACION DE ZOD
const taskStateSchema = z.object({
  todos: z.array(TodoSchema),
  lenght: z.number(),
  completed: z.number(),
  pending: z.number(),
});

//TASK-INITIAL-STATE
export const getTaskInitialState = (): TaskState => {
  // GET-ITEM LOCALSTORAGE
  const localStates = localStorage.getItem(`task-state`);
  if (!localStates) {
    return {
      todos: [],
      lenght: 0,
      completed: 0,
      pending: 0,
    };
  }
  //VALIDAR CON ZOD
  const result = taskStateSchema.safeParse(JSON.parse(localStates));

  if (result.error) {
    console.log(result.error);
    return {
      todos: [],
      lenght: 0,
      completed: 0,
      pending: 0,
    };
  }

  return result.data;
};

export const taskReducer = (
  state: TaskState,
  action: TaskAction,
): TaskState => {
  switch (action.type) {
    case `ADD_TODO`: {
      const newTodo: Todo = {
        id: Date.now(),
        text: action.payload.trim(),
        completed: false,
      };

      return {
        ...state,
        lenght: state.lenght + 1,
        todos: [...state.todos, newTodo],
        pending: state.pending + 1,
      };
    }
    case `DELETE_TODO`: {
      const updatedTodo = state.todos.filter(
        (task) => task.id !== action.payload,
      );
      const completedCount = updatedTodo.filter(
        (task) => task.completed,
      ).length;
      const pendingCount = updatedTodo.length - completedCount;
      return {
        ...state,
        todos: updatedTodo,
        lenght: updatedTodo.length,
        pending: pendingCount,
        completed: completedCount,
      };
    }
    case `TOGGLE_TODO`: {
      const updatedTodos = state.todos.map((task) => {
        if (task.id === action.payload) {
          return { ...task, completed: !task.completed };
        }
        return task;
      });
      const completedCount = updatedTodos.filter(
        (task) => task.completed === true,
      ).length;
      const pendingCount = state.lenght - completedCount;

      return {
        ...state,
        todos: updatedTodos,
        completed: completedCount,
        pending: pendingCount,
      };
    }

    default:
      return state;
  }
};
