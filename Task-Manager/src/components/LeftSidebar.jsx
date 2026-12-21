import { Link } from 'react-router'
export default function LeftSidebar() {
    return (
        
        <>
          <svg width={0} height={0} style={{position: 'absolute'}} aria-hidden="true">
          <symbol id="i-search" viewBox="0 0 16 16"><path d="M11 11l4 4M12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></symbol>
          <symbol id="i-chevron" viewBox="0 0 16 16"><path d="M5.5 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-plus" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" /></symbol>
          <symbol id="i-close" viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" /></symbol>
          <symbol id="i-list" viewBox="0 0 16 16"><path d="M1 3.2l1.3 1.3L4.6 2M1 8.2l1.3 1.3L4.6 7M7 3.5h8M7 8.2h8M7 13h8M2 13h1.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          <symbol id="i-calendar" viewBox="0 0 16 16"><path fill="currentColor" fillRule="evenodd" d="M4 1h2v2h4V1h2v2h1.5A1.5 1.5 0 0 1 15 4.500V6H1V4.500A1.500 1.500 0 0 1 2.500 3H4zM1 7h14v7.500a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 1 14.500zM3.500 8.500v2h2v-2zM7 8.500v2h2v-2zM10.500 8.500v2h2v-2zM3.500 12v2h2v-2zM7 12v2h2v-2zM10.500 12v2h2v-2z" /></symbol>
          <symbol id="i-note" viewBox="0 0 16 16"><path fill="currentColor" d="M2.500 1h11A1.500 1.500 0 0 1 15 2.500V9h-4.500A1.500 1.500 0 0 0 9 10.500V15H2.500A1.500 1.500 0 0 1 1 13.500v-11A1.500 1.500 0 0 1 2.500 1zM10.500 15v-4.500H15z" /></symbol>
          <symbol id="i-settings" viewBox="0 0 16 16"><path d="M1 3h14M1 8h14M1 13h14M5 1.500v3M11 6.500v3M6 11.500v3" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" /></symbol>
          <symbol id="i-signout" viewBox="0 0 16 16"><path fill="currentColor" d="M6 2v2H3v8h3v2H2.500A1.500 1.500 0 0 1 1 12.500v-9A1.500 1.500 0 0 1 2.500 2zM9.500 3L15.500 8l-6 5v-3H5V6h4.500z" /></symbol>
          <symbol id="i-login" viewBox="0 0 16 16"><path fill="currentColor" d="M10 2v2h3v8h-3v2h3.500A1.500 1.500 0 0 0 15 12.500v-9A1.500 1.500 0 0 0 13.500 2zM6.500 3L12.500 8l-6 5v-3H1V6h5.500z" /></symbol>
          <symbol id="i-user-plus" viewBox="0 0 16 16"><path fill="currentColor" d="M6 1.500a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM1 14c0-2.800 2.200-5 5-5s5 2.200 5 5v1H1zM12.500 4h1.500v2h2v1.500h-2v2h-1.500v-2h-2V6h2z" /></symbol>
        </svg>
          <aside className="panel sidebar">
            <div className="brand">TASKFLOW</div>
            <label className="field search"><svg className="icon " aria-hidden="true"><use href="#i-search" /></svg><input type="search" placeholder="Search" aria-label="Search" /></label>
            <h2 className="section-title">TASKS</h2>
            <ul className="nav">
              <li><Link href="/"><svg className="icon " aria-hidden="true"><use href="/" /></svg><span>Today</span><span className="badge">12</span></Link></li>
              <li><Link to="/" className="active" aria-current="page"><svg className="icon " aria-hidden="true"><use href="/" /></svg><span>All</span><span className="badge">25</span></Link></li>
              <li><Link href="#"><svg className="icon " aria-hidden="true"><use href="#i-calendar" /></svg><span>Calendar</span></Link></li>
              <li><Link href="#"><svg className="icon " aria-hidden="true"><use href="#i-note" /></svg><span>Sticky wall</span></Link></li>
            </ul>
            <h2 className="section-title lists-title">LISTS</h2>
            <ul className="nav lists">
              <li><a href="#"><span className="swatch" /><span>Forte</span><span className="badge">2</span></a></li>
              <li><a href="#"><span className="swatch" /><span>ttt</span><span className="badge">2</span></a></li>
              <li><a href="#"><span className="swatch" /><span>gg</span><span className="badge">2</span></a></li>
              <li><button className="add-list" type="button"><svg className="icon " aria-hidden="true"><use href="#i-plus" /></svg>Add new list</button></li>
            </ul>
            <ul className="nav bottom">
              <li>
                <Link to="/login"><svg className="icon " aria-hidden="true"><use href="#i-login" /></svg><span>Login</span></Link>
                </li>
              <li>
                <Link to="/register"><svg className="icon " aria-hidden="true"><use href="#i-user-plus" /></svg><span>Register</span></Link>
                </li>
              <li>
                <Link to="#"><svg className="icon " aria-hidden="true"><use href="#i-settings" /></svg><span>Settings</span></Link>
                </li>
              <li>
                <Link to="/logout"><svg className="icon " aria-hidden="true"><use href="#i-signout" /></svg><span>Logout</span></Link>
                </li>
            </ul>
          </aside>
          </>
       
    );
}