import '../styles.css';
import React, { useState } from 'react';
import axios from 'axios';

function HealthForm() {
    const [formData, setFormData] = useState({
        height: '',
        weight: '',
        age: '',
        sex: ''
    });

    const [results, setResults] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const calculateHealth = (data) => {
        const heightInMeters = data.height / 100;
        const bmi = data.weight / (heightInMeters * heightInMeters);

        let idealCalories;
        if (data.sex.toLowerCase() === 'male') {
            idealCalories = 10 * data.weight + 6.25 * data.height - 5 * data.age + 5;
        } else {
            idealCalories = 10 * data.weight + 6.25 * data.height - 5 * data.age - 161;
        }

        const hydration = data.weight * 35; // 35 ml per kg
        const sleepHours = 8; // Recommended 8 hours

        return { bmi: bmi.toFixed(2), idealCalories: Math.round(idealCalories), hydration, sleepHours };
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const healthData = calculateHealth(formData);

        const completeData = { ...formData, ...healthData };

        try {
            await axios.post('http://localhost:5000/api/submit', completeData);
            setResults(healthData);
            alert('Data saved successfully!');
        } catch (error) {
            alert('Error saving data');
        }
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Health Tracker</h2>
            <form onSubmit={handleSubmit}>
                <input type="number" name="height" placeholder="Height (cm)" value={formData.height} onChange={handleChange} required /><br /><br />
                <input type="number" name="weight" placeholder="Weight (kg)" value={formData.weight} onChange={handleChange} required /><br /><br />
                <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} required /><br /><br />
                <select name="sex" value={formData.sex} onChange={handleChange} required>
                    <option value="">Select Sex</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select><br /><br />
                <button type="submit">Submit</button>
            </form>

            {results && (
                <div style={{ marginTop: '30px' }}>
                    <h3>Your Health Data:</h3>
                    <p>BMI: {results.bmi}</p>
                    <p>Ideal Calories: {results.idealCalories} kcal/day</p>
                    <p>Hydration Needs: {results.hydration} ml/day</p>
                    <p>Recommended Sleep: {results.sleepHours} hours/day</p>
                </div>
            )}
        </div>
    );
}

export default HealthForm;
