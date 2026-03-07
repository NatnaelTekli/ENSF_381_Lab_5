import React from 'react';
import Controls from './Controls.js'
import UserList from './UserList.js'
import Footer from './Footer.js'
import "./App.css";


const App = () => {
  const currentYear = new Date().getFullYear();
  const isLoggedIn = true;

  return (
    <div>
      <h1>ENSF-381: Full Stack Web Development</h1>
      <p>React Components</p>
      <p>Current Year: {currentYear}</p>
      <p>{isLoggedIn ? "Welcome back!" : "Please log in."}</p>

      {isLoggedIn && (
        <div>
          <section>
            <Controls />
          </section>

          <section>
            <h2>User List</h2>
            <UserList />
          </section>

          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;
