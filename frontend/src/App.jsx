import React from 'react';
import { usePrivy } from '@privy-io/react-auth';
import Home from "./pages/Home";
import Galaxy from './components/Backgrounds/Galaxy/Galaxy'; // Optional background component
import Navbar from './components/Navbar';

function App() {
  const { ready, authenticated } = usePrivy();

  if (!ready) return null;

  return (
    <div className="min-h-screen bg-black text-white">
      {!authenticated ? (
        <>
          <Navbar />
          <Galaxy />
          <div className="text-center mt-40">
            <h1 className="text-5xl font-bold tracking-wider">SkillSnap</h1>
            <p className="mt-4 text-lg text-gray-300">
              Skillshare — Micro Freelancing Open World
            </p>
          </div>
        </>
      ) : (
        <Home />
      )}
    </div>
  );
}

export default App;
