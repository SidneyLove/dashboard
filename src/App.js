import { AreaChart } from 'recharts';
import './App.css';
import { MyTable } from './components/Table/Table';
import { MyBarChart } from './components/BarChart/BarChart';
import { MyPieChart } from './components/PieChart/PieChart';
import { ThemeContext, ThemeProvider } from './Theme/ThemeContext';
import { useContext } from 'react';

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
        <div className="App">
          <main className={"App-main " + theme}>
            <div className='toggleThemeContainer'>
              <button onClick={toggleTheme} className={'App-theme-button ' + theme}>{theme === "dark"? "🌙" : "🌞"}</button>
              <p onClick={toggleTheme} className='appThemeText'>{theme === "dark"? "тёмная" : "светлая"} тема</p>
            </div>
            <h1 className={'App-header-text ' + theme}>Работа с данными</h1>
              <p>График продаж за год</p>
              <MyBarChart />
              <p>График прибыли за год</p>
              <MyPieChart />
            <MyTable />
          </main>
        </div>
  );
}

export default App;
