import React, { useState, useEffect } from 'react';
import Leaderboard from './Leaderboard';
import './css/QuestionOfTheDay.css';

const dailyQuestions = [
    "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    "Merge two sorted linked lists and return it as a new sorted list.",
    "Given the root of a binary tree, determine if it is a valid binary search tree (BST).",
    "You are given an array of prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
    "Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.",
    "Given the head of a singly linked list, reverse the list, and return the reversed list.",
    "Write a function to delete a node in a singly-linked list. You will not be given access to the head of the list, instead you will be given access to the node to be deleted directly.",
    "Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    "Given the root of a binary tree, find its maximum depth.",
    "Implement a first in first out (FIFO) queue using only two stacks.",
    "Given a string s, find the length of the longest substring without repeating characters.",
    "Given an array, rotate the array to the right by k steps, where k is non-negative.",
    "Determine whether an integer is a palindrome. An integer is a palindrome when it reads the same backward as forward.",
    "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.",
    "Given a string s, reverse the order of characters in each word within a sentence while still preserving whitespace and initial word order.",
    "Given a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).",
    "The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1.",
    "Given an n-ary tree, find its maximum depth.",
    "Given a string path, which is an absolute path (starting with a slash '/') to a file or directory in a Unix-style file system, convert it to the simplified canonical path.",
    "You are given a large integer represented as an integer array digits, where each digits[i] is the ith digit of the integer. The digits are ordered from most significant to least significant in left-to-right order. The large integer does not contain any leading 0's. Increment the large integer by one and return the resulting array of digits.",
    "Given a non-negative integer x, compute and return the square root of x.",
    "You are given the heads of two sorted linked lists list1 and list2. Merge the two lists in a one sorted list. The list should be made by splicing together the nodes of the first two lists. Return the head of the merged linked list.",
    "Given the head of a linked list, remove the nth node from the end of the list and return its head.",
    "Given a string s consists of some words separated by spaces, return the length of the last word in the string. If the last word does not exist, return 0.",
    "Given two binary trees, write a function to check if they are the same or not.",
    "Given an integer n, return a string array answer (1-indexed) where: answer[i] == 'FizzBuzz' if i is divisible by 3 and 5. answer[i] == 'Fizz' if i is divisible by 3. answer[i] == 'Buzz' if i is divisible by 5. answer[i] == i (as a string) if none of the above conditions are true.",
    "Given the root of a binary tree, invert the tree, and return its root.",
    "Given an array of integers nums, return the number of good pairs. A pair (i, j) is called good if nums[i] == nums[j] and i < j.",
    "Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1.",
    "Given a linked list, determine if it has a cycle in it.",
    "Given an array of integers, find if the array contains any duplicates.",
    "Given a string, determine if it is a palindrome, considering only alphanumeric characters and ignoring cases.",
    "Write a program to find the node at which the intersection of two singly linked lists begins.",
    "Given a binary tree, find its minimum depth.",
    "Given an array of size n, find the majority element. The majority element is the element that appears more than ⌊ n/2 ⌋ times.",
    "Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent. Return the answer in any order.",
    "Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.",
    "Generate a power set from a given set.",
    "Given a collection of distinct integers, return all possible permutations.",
    "Given a collection of integers that might contain duplicates, return all possible permutations.",
    "Given a set of candidate numbers (candidates) (without duplicates) and a target number (target), find all unique combinations in candidates where the candidate numbers sum to target.",
    "Given a collection of candidate numbers (candidates) and a target number (target), find all unique combinations in candidates where the candidate numbers sum to target. Each number in candidates may only be used once in the combination.",
    "Given a 2D board and a word, find if the word exists in the grid.",
    "Given an m x n grid of characters board and a string word, return true if word exists in the grid.",
    "Implement an algorithm to determine if a string has all unique characters.",
    "Given two strings, write a method to decide if one is a permutation of the other.",
    "Write a method to replace all spaces in a string with '%20'.",
    "Implement a function to check if a linked list is a palindrome.",
    "Given a circular linked list, implement an algorithm that returns the node at the beginning of the loop.",
    "Write a function that adds two numbers represented by linked lists.",
    "Implement a function to check if a binary tree is balanced.",
    "Implement a function to create a minimal binary search tree from a sorted array.",
    "Write an algorithm to find the 'next' node (i.e., in-order successor) of a given node in a binary search tree.",
    "Design an algorithm to find the first common ancestor of two nodes in a a binary tree.",
    "Given a binary tree, design an algorithm which creates a linked list of all the nodes at each depth.",
    "Check if a binary tree is a subtree of another binary tree.",
    "You are given two binary trees, T1 and T2, with millions of nodes. Devise an algorithm to decide if T2 is a subtree of T1.",
    "Given a sorted (increasing order) array with unique integer elements, write an algorithm to create a binary search tree with minimal height.",
    "Implement a method to perform basic string compression using the counts of repeated characters.",
    "Given an image represented by an NxN matrix, where each pixel in the image is 4 bytes, write a method to rotate the image by 90 degrees.",
    "Write an algorithm such that if an element in an MxN matrix is 0, its entire row and column are set to 0.",
    "Assume you have a method isSubstring which checks if one word is a substring of another. Given two strings, s1 and s2, write code to check if s2 is a rotation of s1 using only one call to isSubstring.",
    "Implement a MyQueue class which implements a queue using two stacks.",
    "Sort a stack such that the smallest items are on the top. You can use an additional temporary stack, but you may not copy the elements into any other data structure (such as an array).",
    "Implement a data structure for an animal shelter, which holds only dogs and cats, and operates on a strictly 'first in, first out' basis.",
    "Write a function to swap a number in place (that is, without temporary variables).",
    "Write a function to find the maximum of two numbers without using if-else or any other comparison operator.",
    "Design an algorithm to encode a list of strings to a string. The encoded string is then sent over the network and is decoded back to the original list of strings.",

    // Add more questions to reach 100
    "Given a stream of integers and a window size, calculate the moving average of all integers in the sliding window.",
    "Given a binary tree, return the zigzag level order traversal of its nodes' values.",
    "Given a string, find the length of the longest palindromic substring.",
    "Implement a trie with insert, search, and startsWith methods.",
    "Given a list of non-negative integers, arrange them such that they form the largest number.",
    "Given a 2D matrix, find the number of islands.",
    "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.",
    "Given an array of strings, group anagrams together.",
    "Given an unsorted array of integers, find the length of the longest consecutive elements sequence.",
    "Given a binary tree, serialize it to a string and deserialize it back to the tree.",
    "Find the kth largest element in an unsorted array.",
    "Design a data structure that supports adding new words and finding if a string matches any previously added string.",
    "Given a non-empty string s and a dictionary wordDict containing a list of non-empty words, add spaces in s to construct a sentence where each word is a valid dictionary word.",
    "Given an array of integers with possible duplicates, randomly output the index of a given target number.",
    "Given a binary search tree, write a function kthSmallest to find the kth smallest element in it.",
    "Given a 2D board and a list of words from the dictionary, find all words in the board.",
    "Given a list of airline tickets represented by pairs of departure and arrival airports [from, to], reconstruct the itinerary in order.",
    "There are a total of numCourses courses you have to take, labeled from 0 to numCourses-1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai. Return the ordering of courses you should take to finish all courses.",
    "Given an array of meeting time intervals consisting of start and end times, find the minimum number of conference rooms required.",
    "Given a string representing an expression of numbers and operators, return all possible results from computing all the different possible ways to group numbers and operators.",
    "Given an integer array, find the length of the longest increasing subsequence.",
    "Given a set of non-overlapping intervals, insert a new interval into the intervals (merge if necessary).",
    "Given a collection of intervals, merge all overlapping intervals.",
    "Given a robot cleaner in a room modeled as a grid. Each cell in the grid can be empty or blocked. The robot cleaner with an API can move forward, turn left, or turn right. Each turn is 90 degrees. When it tries to move into a blocked cell, its bumper sensor detects the obstacle and it stays on the current cell. Design an algorithm to clean the entire room using these APIs.",
    "Given a string, partition it such that every substring of the partition is a palindrome.",
    "Given a string s, return the longest palindromic subsequence's length.",
    "Given a list of words, please write a program that returns all concatenated words in the given list of words.",
    "Given a string that contains only digits 0-9 and a target value, return all possibilities to add binary operators (not unary) +, -, or * between the digits so they evaluate to the target value.",
    "A group of two or more people wants to meet and minimize the total travel distance. You are given a 2D grid of values 0 or 1, where each 1 marks the home of someone in the group. The distance is calculated using Manhattan Distance, where distance(p1, p2) = |p2.x - p1.x| + |p2.y - p1.y|. Find the total distance that needs to be traveled to reach the best meeting point.",
    "Given a pattern and a string str, find if str follows the same pattern.",
    "Given a string, we can insert at most one character to make it a palindrome. Find the shortest palindrome by adding characters at the beginning of the string.",
    "Given a string array words, find the maximum value of length(word[i]) * length(word[j]) where the two words do not share common letters.",
    "Given a string, find the number of different non-empty palindromic subsequences in it.",
    "Given a string S, find the number of different non-empty palindromic subsequences in S, and return it modulo 10^9 + 7."
];

export default function QuestionOfTheDay() {
    const [question, setQuestion] = useState('');
    const [streak, setStreak] = useState(115); // Placeholder for streak count
    const [showLeaderboard, setShowLeaderboard] = useState(false);

    useEffect(() => {
        const lastUpdate = localStorage.getItem('lastUpdate');
        const today = new Date().toDateString();

        if (lastUpdate === today) {
            const storedQuestionIndex = localStorage.getItem('questionIndex');
            setQuestion(dailyQuestions[storedQuestionIndex]);
        } else {
            const randomIndex = Math.floor(Math.random() * dailyQuestions.length);
            setQuestion(dailyQuestions[randomIndex]);
            localStorage.setItem('questionIndex', randomIndex);
            localStorage.setItem('lastUpdate', today);
            // Logic to increment streak would go here
        }
    }, []);

    const toggleLeaderboard = () => {
        setShowLeaderboard(!showLeaderboard);
    };

    return (
        <div className="question-of-the-day-container">
            <h2 className="qotd-title">Question Of The Day</h2>
            <div className="question-box">
                <p className="question-text">{question}</p>
            </div>
            <div className="qotd-actions">
                <div className="streak-container">
                    <span>Your current streak</span>
                    <span className="streak-count">{streak} days 🔥</span>
                </div>
                <div className="qotd-action-buttons">
                    <button className="qotd-button" onClick={toggleLeaderboard}>
                        {showLeaderboard ? 'Hide Leaderboard' : 'Show Leaderboard'}
                    </button>
                    <button className="qotd-button attempt-button">Attempt Now</button>
                </div>
            </div>
            {showLeaderboard && <Leaderboard />}
        </div>
    );
}
