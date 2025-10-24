import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import QuestionOfTheDay from "./QuestionOfTheDay.jsx";
import PracticeByDataStructure from "./PracticeByDataStructure.jsx";
import './css/Duality.css';

export default function Duality() {
  useEffect(() => {
    const originalBackgroundColor = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#1a1a1a';

    return () => {
      document.body.style.backgroundColor = originalBackgroundColor;
    };
  }, []);

  return (
    <div className="duality-page">
      <Link to="/" className="absolute top-4 left-4 bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
        &larr; Back to Home
      </Link>
      <h1 className="heading">Welcome to Duality</h1>
      <QuestionOfTheDay />
      <PracticeByDataStructure />
    </div>
  )
}