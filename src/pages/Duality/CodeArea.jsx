import './css/CodeArea.css';

function CodeArea() {
  return (
    <div className="code-area-container">
      {/* ====== Question Display Area ====== */}
      <div className="question-box">
        <h2 className="question-title">DSA Question of the DAY</h2>

        {/* TODO: Inject different questions via state based on difficulty */}
        <p className="question-description">
          {/* Example shown for easy */}
          Given an array of integers, return indices of the two numbers such that they add up to a specific target.
        </p>

        <div className="question-extras">
          <p><strong>Constraints:</strong> 1 ≤ nums.length ≤ 10⁴</p>
          <p><strong>Example:</strong> Input: [2, 7, 11, 15], target = 9 → Output: [0, 1]</p>
        </div>
      </div>
          



      {/* ====== Controls Section ====== */}
      <div className="code-area-controls">
        {/* TODO: Language selection state */}
        <div className="control-group">
          <label htmlFor="language">Language:</label>
          <select id="language">
            <option value="cpp">C++</option>
            <option value="java">Java</option>
            <option value="python">Python</option>
          </select>
        </div>

        {/* TODO: Difficulty selection state */}
        <div className="control-group">
          <label htmlFor="difficulty">Difficulty:</label>
          <select id="difficulty">
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

       
      </div>

      

      {/* TODO: Code textarea state */}
      <textarea
        className="code-editor"
        placeholder="Write your code here..."
      ></textarea>
         <div className="run-autorun-container">
  <button className="run-button">Run Code</button>

  <div className="control-group autorun-toggle">
    <label htmlFor="autorun">Auto-run:</label>
    <input type="checkbox" id="autorun" />
  </div>
</div>

          

      {/* TODO: Output display state */}
      <div className="output-box">
        <h3>Output:</h3>
        <pre className="output-text">
          No output yet.
        </pre>
      </div>
    </div>
  );
}

export default CodeArea;
