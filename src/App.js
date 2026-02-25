import logo from './logo.svg';
import './App.css';
import CrudJsonApi from './componentes/CrudJsonApi';



function App() {
  return (
    <div className="App">
      <img src={logo} className='App-logo' alt="logo"/>
      <CrudJsonApi/>
    </div>
  );
}

export default App;
