import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [age, setAge] = useState('');
  const [sex, setSex] = useState('female');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const inputBase =
    'w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    const heightNum = Number(height);
    const weightNum = weight ? Number(weight) : null;

    if (!heightNum || heightNum < 100) {
      setError('Please enter a valid height in cm (at least 100 cm).');
      return;
    }

    // Height conversions
    const heightIn = heightNum / 2.54; // inches
    const heightM = heightNum / 100; // meters

    // Devine formula (kg)
    let ibwKg =
      sex === 'male'
        ? 50 + 2.3 * (heightIn - 60)
        : 45.5 + 2.3 * (heightIn - 60);

    // Healthy BMI range 18.5 – 24.9
    const minBMIWeight = 18.5 * heightM * heightM;
    const maxBMIWeight = 24.9 * heightM * heightM;

    let diffFromCurrent = null;
    let diffLabel = null;

    if (weightNum && weightNum > 0) {
      diffFromCurrent = Number((weightNum - ibwKg).toFixed(1));
      if (diffFromCurrent > 2) diffLabel = 'above';
      else if (diffFromCurrent < -2) diffLabel = 'below';
      else diffLabel = 'very close to';
    }

    setResult({
      ibw: ibwKg.toFixed(1),
      bmiMin: minBMIWeight.toFixed(1),
      bmiMax: maxBMIWeight.toFixed(1),
      diffFromCurrent,
      diffLabel,
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-md h-fit bg-white shadow-md rounded-xl p-6">
        <h2 className="text-2xl font-semibold text-center mb-2">
          Ideal Body Weight Calculator
        </h2>
        <p className="text-gray-500 text-sm text-center mb-5">
          Estimate based on the Devine formula and healthy BMI range.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1: Age + Sex */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium block">Age (years)</label>
              <input
                className={inputBase}
                type="number"
                placeholder="e.g. 28"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium block">Sex</label>
              <select
                className={inputBase}
                value={sex}
                onChange={(e) => setSex(e.target.value)}
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </div>
          </div>

          {/* Row 2: Height + Current Weight */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium block">Height (cm)</label>
              <input
                className={inputBase}
                type="number"
                placeholder="e.g. 170"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium block">
                Current Weight (kg){' '}
                <span className="text-xs text-gray-400">(optional)</span>
              </label>
              <input
                className={inputBase}
                type="number"
                placeholder="e.g. 65"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-sm transition"
          >
            Calculate
          </button>
        </form>

        {error && (
          <p className="mt-4 bg-red-100 text-red-600 p-3 rounded-lg text-sm">
            {error}
          </p>
        )}

        {result && (
          <div className="bg-gray-50 p-4 rounded-lg shadow-inner mt-6">
            <h3 className="text-lg font-medium mb-2">
              Your Ideal Body Weight
            </h3>

            <p className="text-3xl font-bold text-blue-600">
              {result.ibw} kg
            </p>

            {result.diffFromCurrent !== null && (
              <p className="text-gray-600 text-sm mt-1">
                Your current weight is{' '}
                <strong>
                  {Math.abs(result.diffFromCurrent)} kg {result.diffLabel} ideal
                  weight
                </strong>
                .
              </p>
            )}

            <hr className="my-3" />

            <p className="text-gray-700 text-sm">
              Healthy BMI weight range:{' '}
              <strong>
                {result.bmiMin} kg – {result.bmiMax} kg
              </strong>
            </p>

            <p className="text-xs text-gray-400 mt-3">
              Educational estimate only. Individual ideal weight can vary with
              body composition, ethnicity, and frame size.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
