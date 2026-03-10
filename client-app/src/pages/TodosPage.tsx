import { useState, useEffect, FormEvent } from 'react';
import Layout from '../components/Layout';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../api/todosApi';
import { TodoItemDto, CreateTodoRequest, TodoPriority } from '../types';

type FilterTab = 'all' | 'active' | 'completed';
type SortBy = 'createdAt' | 'dueDate' | 'priority';

const priorityLabels: Record<TodoPriority, string> = {
  [TodoPriority.Low]: 'Low',
  [TodoPriority.Medium]: 'Medium',
  [TodoPriority.High]: 'High',
  [TodoPriority.Critical]: 'Critical',
};

const priorityClasses: Record<TodoPriority, string> = {
  [TodoPriority.Low]: 'priority-low',
  [TodoPriority.Medium]: 'priority-medium',
  [TodoPriority.High]: 'priority-high',
  [TodoPriority.Critical]: 'priority-critical',
};

function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString();
}

function truncate(text: string | null | undefined, maxLen: number): string {
  if (!text) return '';
  return text.length > maxLen ? text.substring(0, maxLen) + '...' : text;
}

function TodosPage() {
  const [todos, setTodos] = useState<TodoItemDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');
  const [sortBy, setSortBy] = useState<SortBy>('createdAt');

  // Add form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [addTitle, setAddTitle] = useState('');
  const [addDescription, setAddDescription] = useState('');
  const [addPriority, setAddPriority] = useState<TodoPriority>(TodoPriority.Medium);
  const [addDueDate, setAddDueDate] = useState('');
  const [addLoading, setAddLoading] = useState(false);

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editPriority, setEditPriority] = useState<TodoPriority>(TodoPriority.Medium);
  const [editDueDate, setEditDueDate] = useState('');
  const [editLoading, setEditLoading] = useState(false);

  // Delete confirmation
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to load todos.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!addTitle.trim()) return;

    setAddLoading(true);
    try {
      const request: CreateTodoRequest = {
        title: addTitle.trim(),
        description: addDescription.trim() || undefined,
        priority: addPriority,
        dueDate: addDueDate || undefined,
      };
      const newTodo = await createTodo(request);
      setTodos((prev) => [...prev, newTodo]);
      setAddTitle('');
      setAddDescription('');
      setAddPriority(TodoPriority.Medium);
      setAddDueDate('');
      setShowAddForm(false);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to create todo.');
      }
    } finally {
      setAddLoading(false);
    }
  };

  const handleToggleComplete = async (todo: TodoItemDto) => {
    try {
      const updated = await updateTodo(todo.id, {
        isCompleted: !todo.isCompleted,
      });
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? updated : t)));
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to update todo.');
      }
    }
  };

  const startEdit = (todo: TodoItemDto) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setEditPriority(todo.priority);
    setEditDueDate(todo.dueDate ? todo.dueDate.split('T')[0] : '');
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingId || !editTitle.trim()) return;

    setEditLoading(true);
    try {
      const updated = await updateTodo(editingId, {
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
        priority: editPriority,
        dueDate: editDueDate || undefined,
      });
      setTodos((prev) => prev.map((t) => (t.id === editingId ? updated : t)));
      setEditingId(null);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to update todo.');
      }
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      setDeletingId(null);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to delete todo.');
      }
    }
  };

  // Filtering
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.isCompleted;
    if (filter === 'completed') return todo.isCompleted;
    return true;
  });

  // Sorting
  const sortedTodos = [...filteredTodos].sort((a, b) => {
    if (sortBy === 'priority') {
      return b.priority - a.priority;
    }
    if (sortBy === 'dueDate') {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    }
    // createdAt default
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <Layout>
      <div className="todos-page">
        <div className="todos-header">
          <h1>My Todos</h1>
          <button
            className="btn btn-primary"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : '+ Add Todo'}
          </button>
        </div>

        {error && (
          <div className="alert alert-error">
            {error}
            <button className="alert-dismiss" onClick={() => setError('')}>
              &times;
            </button>
          </div>
        )}

        {showAddForm && (
          <div className="card todo-form-card">
            <h3>New Todo</h3>
            <form onSubmit={handleAdd}>
              <div className="form-group">
                <label className="label" htmlFor="add-title">Title</label>
                <input
                  id="add-title"
                  type="text"
                  className="input"
                  placeholder="What needs to be done?"
                  value={addTitle}
                  onChange={(e) => setAddTitle(e.target.value)}
                  disabled={addLoading}
                  required
                />
              </div>
              <div className="form-group">
                <label className="label" htmlFor="add-desc">Description</label>
                <textarea
                  id="add-desc"
                  className="input textarea"
                  placeholder="Add details (optional)"
                  value={addDescription}
                  onChange={(e) => setAddDescription(e.target.value)}
                  disabled={addLoading}
                  rows={3}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="label" htmlFor="add-priority">Priority</label>
                  <select
                    id="add-priority"
                    className="input"
                    value={addPriority}
                    onChange={(e) => setAddPriority(Number(e.target.value) as TodoPriority)}
                    disabled={addLoading}
                  >
                    <option value={TodoPriority.Low}>Low</option>
                    <option value={TodoPriority.Medium}>Medium</option>
                    <option value={TodoPriority.High}>High</option>
                    <option value={TodoPriority.Critical}>Critical</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="label" htmlFor="add-due">Due Date</label>
                  <input
                    id="add-due"
                    type="date"
                    className="input"
                    value={addDueDate}
                    onChange={(e) => setAddDueDate(e.target.value)}
                    disabled={addLoading}
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={addLoading}>
                  {addLoading ? 'Adding...' : 'Add Todo'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowAddForm(false)}
                  disabled={addLoading}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="todos-controls">
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({todos.length})
            </button>
            <button
              className={`filter-tab ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active ({todos.filter((t) => !t.isCompleted).length})
            </button>
            <button
              className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({todos.filter((t) => t.isCompleted).length})
            </button>
          </div>

          <div className="sort-control">
            <label className="label" htmlFor="sort-select">Sort by:</label>
            <select
              id="sort-select"
              className="input input-sm"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
            >
              <option value="createdAt">Created Date</option>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">
            <p>Loading todos...</p>
          </div>
        ) : sortedTodos.length === 0 ? (
          <div className="empty-state">
            <p>
              {filter === 'all'
                ? 'No todos yet. Create your first one!'
                : filter === 'active'
                ? 'No active todos.'
                : 'No completed todos.'}
            </p>
          </div>
        ) : (
          <div className="todos-list">
            {sortedTodos.map((todo) => (
              <div
                key={todo.id}
                className={`card todo-card ${todo.isCompleted ? 'todo-completed' : ''}`}
              >
                {editingId === todo.id ? (
                  <form onSubmit={handleEdit} className="todo-edit-form">
                    <div className="form-group">
                      <label className="label" htmlFor="edit-title">Title</label>
                      <input
                        id="edit-title"
                        type="text"
                        className="input"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        disabled={editLoading}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="label" htmlFor="edit-desc">Description</label>
                      <textarea
                        id="edit-desc"
                        className="input textarea"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        disabled={editLoading}
                        rows={2}
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="label" htmlFor="edit-priority">Priority</label>
                        <select
                          id="edit-priority"
                          className="input"
                          value={editPriority}
                          onChange={(e) =>
                            setEditPriority(Number(e.target.value) as TodoPriority)
                          }
                          disabled={editLoading}
                        >
                          <option value={TodoPriority.Low}>Low</option>
                          <option value={TodoPriority.Medium}>Medium</option>
                          <option value={TodoPriority.High}>High</option>
                          <option value={TodoPriority.Critical}>Critical</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="label" htmlFor="edit-due">Due Date</label>
                        <input
                          id="edit-due"
                          type="date"
                          className="input"
                          value={editDueDate}
                          onChange={(e) => setEditDueDate(e.target.value)}
                          disabled={editLoading}
                        />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={editLoading}
                      >
                        {editLoading ? 'Saving...' : 'Save'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={cancelEdit}
                        disabled={editLoading}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="todo-card-header">
                      <label className="todo-checkbox">
                        <input
                          type="checkbox"
                          checked={todo.isCompleted}
                          onChange={() => handleToggleComplete(todo)}
                        />
                        <span className="todo-title">{todo.title}</span>
                      </label>
                      <span className={`priority-badge ${priorityClasses[todo.priority]}`}>
                        {priorityLabels[todo.priority]}
                      </span>
                    </div>

                    {todo.description && (
                      <p className="todo-description">
                        {truncate(todo.description, 120)}
                      </p>
                    )}

                    <div className="todo-card-footer">
                      <div className="todo-meta">
                        {todo.dueDate && (
                          <span className="todo-due-date">
                            Due: {formatDate(todo.dueDate)}
                          </span>
                        )}
                        <span className="todo-created">
                          Created: {formatDate(todo.createdAt)}
                        </span>
                      </div>
                      <div className="todo-actions">
                        <button
                          className="btn btn-sm btn-outline"
                          onClick={() => startEdit(todo)}
                        >
                          Edit
                        </button>
                        {deletingId === todo.id ? (
                          <span className="delete-confirm">
                            <span>Delete?</span>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDelete(todo.id)}
                            >
                              Yes
                            </button>
                            <button
                              className="btn btn-sm btn-outline"
                              onClick={() => setDeletingId(null)}
                            >
                              No
                            </button>
                          </span>
                        ) : (
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => setDeletingId(todo.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default TodosPage;
