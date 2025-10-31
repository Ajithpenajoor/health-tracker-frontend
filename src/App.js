// App.js
import React, { useState } from 'react';
import './styles.css';

function App() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState('');
  const [sex, setSex] = useState('');
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState('bmi');
  const [error, setError] = useState('');

  const calculateHealth = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    const a = parseInt(age);

    if (isNaN(h) || isNaN(w) || isNaN(a) || !sex || h <= 0 || w <= 0 || a <= 0) {
      setError('❗ Please enter valid, positive values for all fields.');
      setResult(null);
      return;
    }

    const bmi = (w / (h * h)).toFixed(2);
    const calories = sex === 'male'
      ? 10 * w + 6.25 * height - 5 * a + 5
      : 10 * w + 6.25 * height - 5 * a - 161;

    const water = (w * 35).toFixed(0); // in ml
    const sleep = a < 18 ? 8 : (a <= 64 ? 7 : 6); // hours

    const userResult = {
      bmi,
      calories: calories.toFixed(0),
      water,
      sleep
    };

    setResult(userResult);
    setError('');
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h1>Health Tracker</h1>

      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />
      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <select value={sex} onChange={(e) => setSex(e.target.value)}>
        <option value="">Select Sex</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      {error && <div className="result" style={{ color: 'red' }}>{error}</div>}

      <button type="button" onClick={calculateHealth}>Calculate</button>

      {result && (
        <>
          <div className="tabs">
            <button
              type="button"
              className={activeTab === 'bmi' ? 'active' : ''}
              onClick={() => setActiveTab('bmi')}
            >
              BMI
            </button>
            <button
              type="button"
              className={activeTab === 'calories' ? 'active' : ''}
              onClick={() => setActiveTab('calories')}
            >
              Calories
            </button>
            <button
              type="button"
              className={activeTab === 'sleep' ? 'active' : ''}
              onClick={() => setActiveTab('sleep')}
            >
              Sleep
            </button>
            <button
              type="button"
              className={activeTab === 'hydration' ? 'active' : ''}
              onClick={() => setActiveTab('hydration')}
            >
              Hydration
            </button>
          </div>

          <div className="result animated-fade">
            {activeTab === 'bmi' && (
              <>
                <h3>BMI Result</h3>
                <p><strong>Your BMI:</strong> {result.bmi}</p>
              </>
            )}
            {activeTab === 'calories' && (
              <>
                <h3>Calories Recommendation</h3>
                <p><strong>Ideal Calories:</strong> {result.calories} kcal/day</p>
              </>
            )}
            {activeTab === 'sleep' && (
              <>
                <h3>Recommended Sleep</h3>
                <p><strong>Sleep:</strong> {result.sleep} hours/night</p>
              </>
            )}
            {activeTab === 'hydration' && (
              <>
                <h3>Hydration</h3>
                <p><strong>Water Intake:</strong> {result.water} ml/day</p>
              </>
            )}
          </div>
        </>
      )}
    </form>
  );
}

export default App;

