export default function TaskDetails() {
    return (
        <aside className="panel details">
        <header>
          <h2>Task Details</h2>
          <button 
            className="close" 
            type="button" 
            aria-label="Close"><svg className="icon " aria-hidden="true"><use href="#i-close" /></svg>
          </button>
          </header>
        <input 
          className="field title" 
          type="text" 
          defaultValue="Agricultura #05" 
          aria-label="Task title" />

        <textarea 
          className="field" 
          placeholder="Description" 
          aria-label="Description" 
          defaultValue={""} 
          />

        <label htmlFor="list">List</label>

        <select 
          id="list" 
          className="field">
            <option>Forte</option>
            <option>ttt</option>
            <option>gg</option>
        </select>
        <label htmlFor="due">Due date - 28 de Jul 2023</label>
        <input id="due" className="field date" type="date" defaultValue="2023-07-28" />
        <label htmlFor="subtask">Subtasks:</label>
        <div className="field subtask-add"><svg className="icon " aria-hidden="true"><use href="#i-plus" /></svg><input id="subtask" type="text" placeholder="Add New Subtask" /></div>
        <label className="subtask"><input type="checkbox" />Flores</label>
        <div className="actions"><button className="delete" type="button">Delete task</button>
        <button className="save" type="button">Save changes</button></div>
      </aside>
    );
}