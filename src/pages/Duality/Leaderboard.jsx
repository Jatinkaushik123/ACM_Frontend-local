import './css/Leaderboard.css';

function Leaderboard() {
  // TODO: Replace with real leaderboard data (state or props)
  const leaderboardData = [
    { rank: 1, name: "Mehul Vig && Namandeep Singh", score: 190 },
    { rank: 2, name: "Sejal Gupta", score: 185 },
    { rank: 3, name: "Gaurav Gosh", score: 180 },
    { rank: 4, name: "Mehak Bhardwaj", score: 170 },
    { rank: 5, name: "Suvansh Sehgal", score: 165 },
    { rank: 6, name: "Koi Na Bhai", score: 150 } // This represents the current user
  ];

  // Medal and emoji map
  const medals = {
    1: '🥇',
    2: '🥈',
    3: '🥉'
  };

  return (
    <div className="leaderboard-container">
      <h2 className="leaderboard-title">Leaderboard</h2>

      <table className="leaderboard-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {leaderboardData.map(user => (
            <tr key={user.rank || user.name} className={`${
              user.rank <= 3 ? 'top-rank' : ''
            } ${user.name === 'You' ? 'current-user' : ''}`}>
              <td>{medals[user.rank] || user.rank}</td>
              <td>{user.name}</td>
              <td>{user.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Leaderboard;