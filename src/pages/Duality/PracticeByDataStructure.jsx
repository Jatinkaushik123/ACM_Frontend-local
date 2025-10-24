import React, { useState } from 'react';
import './css/PracticeByDataStructure.css';

const practiceQuestions = {
    Array: [
        { question: "Find the missing number in an array.", difficulty: "EASY" },
        { question: "Rotate an array to the right by k steps.", difficulty: "EASY" },
        { question: "Find the duplicate number in an array.", difficulty: "EASY" },
        { question: "Find the contiguous subarray with the largest sum.", difficulty: "MEDIUM" },
        { question: "Merge k sorted arrays.", difficulty: "HARD" },
    ],
    Stack: [
        { question: "Implement a stack using queues.", difficulty: "EASY" },
        { question: "Check for balanced parentheses in an expression.", difficulty: "EASY" },
        { question: "Implement a min stack.", difficulty: "EASY" },
        { question: "Evaluate a postfix expression.", difficulty: "MEDIUM" },
        { question: "Find the largest rectangle in a histogram.", difficulty: "HARD" },
    ],
    Queue: [
        { question: "Implement a queue using stacks.", difficulty: "EASY" },
        { question: "Generate binary numbers from 1 to n using a queue.", difficulty: "EASY" },
        { question: "Reverse a queue.", difficulty: "EASY" },
        { question: "Find the first non-repeating character in a stream.", difficulty: "MEDIUM" },
        { question: "Implement a sliding window maximum.", difficulty: "HARD" },
    ],
    Strings: [
        { question: "Reverse a string.", difficulty: "EASY" },
        { question: "Check if a string is a palindrome.", difficulty: "EASY" },
        { question: "Find the first non-repeating character in a string.", difficulty: "EASY" },
        { question: "Find the longest substring without repeating characters.", difficulty: "MEDIUM" },
        { question: "Implement atoi to convert a string to an integer.", difficulty: "HARD" },
    ],
    Trees: [
        { question: "Find the maximum depth of a binary tree.", difficulty: "EASY" },
        { question: "Invert a binary tree.", difficulty: "EASY" },
        { question: "Check if a binary tree is symmetric.", difficulty: "EASY" },
        { question: "Find the lowest common ancestor of a binary search tree.", difficulty: "MEDIUM" },
        { question: "Serialize and deserialize a binary tree.", difficulty: "HARD" },
    ],
    Heap: [
        { question: "Find the k-th largest element in an array.", difficulty: "EASY" },
        { question: "Implement a max heap.", difficulty: "EASY" },
        { question: "Merge k sorted lists.", difficulty: "EASY" },
        { question: "Find the median from a data stream.", difficulty: "MEDIUM" },
        { question: "Find the skyline.", difficulty: "HARD" },
    ],
    Hash: [
        { question: "Find two numbers that sum to a target.", difficulty: "EASY" },
        { question: "Group anagrams together.", difficulty: "EASY" },
        { question: "Count the number of subarrays with a given sum.", difficulty: "EASY" },
        { question: "Find the longest consecutive sequence.", difficulty: "MEDIUM" },
        { question: "Design a data structure that supports all of insert, delete, and getRandom in O(1) time.", difficulty: "HARD" },
    ],
};

const AccordionItem = ({ title, questions }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="accordion-item">
            <div className="accordion-title" onClick={() => setIsOpen(!isOpen)}>
                <span>{title}</span>
                <span>{isOpen ? '-' : '+'}</span>
            </div>
            {isOpen && (
                <div className="accordion-content">
                    {questions.map((q, index) => (
                        <div key={index} className="question-item">
                            <span className="question-text">{index + 1}. {q.question}</span>
                            <div className="question-details">
                                <span className={`difficulty ${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                                <button className="solve-button">Click Here</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default function PracticeByDataStructure() {
    return (
        <div className="practice-container">
            <h2 className="practice-title">Practice by Data Structure</h2>
            <div className="accordion">
                {Object.entries(practiceQuestions).map(([title, questions]) => (
                    <AccordionItem key={title} title={title} questions={questions} />
                ))}
            </div>
        </div>
    );
}
