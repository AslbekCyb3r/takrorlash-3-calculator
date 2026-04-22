import { useState } from 'react';
import './App.css';

function App() {



  const [value, setvalue] = useState('')
  const operators = ['+', '-', '*', '/'];



  const handleoperator = (e) => {
    const son = value[value.length - 1];

    if (operators.includes(son)) {
      setvalue(value.slice(0, -1) + e);
    } else {
      setvalue(value + e);
    }
  };


  return (
    <div className="App">
      <div className="bg-white shadow-2xl rounded-2xl p-5 w-80 m-auto mt-20">

        <div className="bg-gray-200 rounded-xl p-4 mb-4 text-right text-2xl font-semibold">
          <input className="w-full bg-transparent outline-none text-right"
            type="text" value={value} />
        </div>

        <div className="grid grid-cols-4 gap-3">

          <button value="DEL" onClick={() => setvalue(value.slice(0, -1))} className="btn">DEL</button>
          <button value="00" onClick={(e) => setvalue(value + e.target.value)} className="btn">00</button>
          <button value="AC" onClick={() => setvalue('')} className="btn">AC</button>

          <button value="/" onClick={(e) => handleoperator(e.target.value)} className="btn bg-orange-500 text-white">÷</button>

          <button value="7" onClick={(e) => setvalue(value + e.target.value)} className="btn">7</button>
          <button value="8" onClick={(e) => setvalue(value + e.target.value)} className="btn">8</button>
          <button value="9" onClick={(e) => setvalue(value + e.target.value)} className="btn">9</button>
          <button value="*" onClick={(e) => handleoperator(e.target.value)} className="btn bg-orange-500 text-white">×</button>

          <button value="4" onClick={(e) => setvalue(value + e.target.value)} className="btn">4</button>
          <button value="5" onClick={(e) => setvalue(value + e.target.value)} className="btn">5</button>
          <button value="6" onClick={(e) => setvalue(value + e.target.value)} className="btn">6</button>
          <button value="-" onClick={(e) => handleoperator(e.target.value)} className="btn bg-orange-500 text-white">−</button>

          <button value="1" onClick={(e) => setvalue(value + e.target.value)} className="btn">1</button>
          <button value="2" onClick={(e) => setvalue(value + e.target.value)} className="btn">2</button>
          <button value="3" onClick={(e) => setvalue(value + e.target.value)} className="btn">3</button>
          <button value="+" onClick={(e) => handleoperator(e.target.value)} className="btn bg-orange-500 text-white">+</button>

          <button value="0" onClick={(e) => setvalue(value + e.target.value)} className="btn col-span-2">0</button>
          <button value="." onClick={(e) => setvalue(value + e.target.value)} className="btn">.</button>

          <button className="btn bg-orange-500 text-white" onClick={() => setvalue(eval(value))}>
            =
          </button>

        </div>
      </div>
    </div>
  );
}

export default App;
