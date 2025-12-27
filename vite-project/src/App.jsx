import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import MainDashboard from './components/MainDashboard'
import { Boards } from './data/desks'

function App() {
  const [boards, setBoards] = useState(Boards);
  return (
    <div>
      <Header />
      <MainDashboard boards={boards} />
    </div>
  );
}

export default App;
