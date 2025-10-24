import './css/Streak.css';

function Streak() {
   
    const currentDay = 15;

    return (
        <div className="streak-card">
            <div className="streak-header">
                <h2>🔥 You're on <span className="highlight">Day {currentDay}</span></h2>
                <p className="streak-subtext">Keep it up – you're killing it 🚀</p>
            </div>

            <div className="streak-scroll">
                {Array.from({ length: 30 }).map((_, i) => (
                    <div
                        key={i}
                        className={`streak-circle ${i < currentDay ? "active" : ""}`}
                        title={`Day ${i + 1}`}
                    >
                        {i + 1}
                    </div>
                ))}
            </div>

            <div className="streak-progress">
                <div className="streak-bar" style={{ width: `${(currentDay / 30) * 100}%` }}></div>
            </div>
        </div>
    );
}

export default Streak
