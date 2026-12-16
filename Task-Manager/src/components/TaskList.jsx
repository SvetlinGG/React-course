export default function TaskList() {


    return (
        <main>
        <h1>All</h1>
        <label className="add-task"><svg className="icon " aria-hidden="true"><use href="#i-plus" /></svg>
        <input 
          className="add-task-input" 
          type="text" 
          placeholder="Add New Task" 
          aria-label="Add new task" />
          </label>
        <ul className="tasks">
          <li className="task">
            <input type="checkbox" aria-label="Complete one more" />
            <div className="task-body">
              <h2>one more</h2>
              <div className="meta">
                <span className="meta-item"><span className="swatch" />ttt</span>
              </div>
            </div>
            <button className="open" type="button" aria-label="Open one more"><svg className="icon " aria-hidden="true"><use href="#i-chevron" /></svg></button>
          </li>
          
        </ul>
      </main>
    );
}