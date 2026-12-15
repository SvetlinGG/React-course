export default function TaskList() {


    return (
        <main>
        <h1>All</h1>
        <label className="add-task"><svg className="icon " aria-hidden="true"><use href="#i-plus" /></svg><input type="text" placeholder="Add New Task" aria-label="Add new task" /></label>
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
          <li className="task">
            <input type="checkbox" aria-label="Complete Teste em foret" />
            <div className="task-body">
              <h2>Teste em foret</h2>
              <div className="meta">
                <span className="meta-item"><span className="swatch" />Forte</span>
              </div>
            </div>
            <button className="open" type="button" aria-label="Open Teste em foret"><svg className="icon " aria-hidden="true"><use href="#i-chevron" /></svg></button>
          </li>
          <li className="task">
            <input type="checkbox" aria-label="Complete Agricultura #05" />
            <div className="task-body">
              <h2>Agricultura #05</h2>
              <div className="meta">
                <span className="meta-item"><svg className="icon " aria-hidden="true"><use href="#i-calendar" /></svg>28 de Jul 2023</span>
                <span className="meta-item"><span className="badge">1</span>Subtasks</span>
                <span className="meta-item"><span className="swatch" />Forte</span>
              </div>
            </div>
            <button className="open" type="button" aria-label="Open Agricultura #05"><svg className="icon " aria-hidden="true"><use href="#i-chevron" /></svg></button>
          </li>
          <li className="task">
            <input type="checkbox" aria-label="Complete mais um testeeeee" defaultChecked />
            <div className="task-body">
              <h2>mais um testeeeee</h2>
              <div className="meta">
                <span className="meta-item"><span className="swatch" />gg</span>
              </div>
            </div>
            <button className="open" type="button" aria-label="Open mais um testeeeee"><svg className="icon " aria-hidden="true"><use href="#i-chevron" /></svg></button>
          </li>
          <li className="task">
            <input type="checkbox" aria-label="Complete teste" />
            <div className="task-body">
              <h2>teste</h2>
              <div className="meta">
                <span className="meta-item"><span className="swatch" />gg</span>
              </div>
            </div>
            <button className="open" type="button" aria-label="Open teste"><svg className="icon " aria-hidden="true"><use href="#i-chevron" /></svg></button>
          </li>
          <li className="task">
            <input type="checkbox" aria-label="Complete Anataniel" />
            <div className="task-body">
              <h2>Anataniel</h2>
            </div>
            <button className="open" type="button" aria-label="Open Anataniel"><svg className="icon " aria-hidden="true"><use href="#i-chevron" /></svg></button>
          </li>
          <li className="task">
            <input type="checkbox" aria-label="Complete Gestão de usuários #01" />
            <div className="task-body">
              <h2>Gestão de usuários #01</h2>
              <div className="meta">
                <span className="meta-item"><svg className="icon " aria-hidden="true"><use href="#i-calendar" /></svg>30 de Sep 2023</span>
                <span className="meta-item"><span className="badge">5</span>Subtasks</span>
                <span className="meta-item"><span className="swatch" />Trabalho</span>
              </div>
            </div>
            <button className="open" type="button" aria-label="Open Gestão de usuários #01"><svg className="icon " aria-hidden="true"><use href="#i-chevron" /></svg></button>
          </li>
          <li className="task">
            <input type="checkbox" aria-label="Complete est" defaultChecked />
            <div className="task-body">
              <h2>est</h2>
              <div className="meta">
                <span className="meta-item"><svg className="icon " aria-hidden="true"><use href="#i-calendar" /></svg>06 de Dec 1982</span>
                <span className="meta-item"><span className="badge">1</span>Subtasks</span>
                <span className="meta-item"><span className="swatch"  />numquam</span>
              </div>
            </div>
            <button className="open" type="button" aria-label="Open est"><svg className="icon " aria-hidden="true"><use href="#i-chevron" /></svg></button>
          </li>
          <li className="task">
            <input type="checkbox" aria-label="Complete consequatur" />
            <div className="task-body">
              <h2>consequatur</h2>
              <div className="meta">
                <span className="meta-item"><svg className="icon " aria-hidden="true"><use href="#i-calendar" /></svg>27 de Jul 2023</span>
                <span className="meta-item"><span className="badge">2</span>Subtasks</span>
                <span className="meta-item"><span className="swatch" />ttt</span>
              </div>
            </div>
            <button className="open" type="button" aria-label="Open consequatur"><svg className="icon " aria-hidden="true"><use href="#i-chevron" /></svg></button>
          </li>
        </ul>
      </main>
    );
}