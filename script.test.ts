interface TestCase {
    id: string;
    category: string;
    description: string;
    steps: string;
    expectedResult: string;
}

const testCases: TestCase[] = [
    {
        id: "TC01",
        category: "Positive",
        description: "Initialize the quiz successfully.",
        steps: "Load the quiz with valid question data and all required HTML elements.",
        expectedResult: "The first question and its options are displayed successfully.",
    },
    {
        id: "TC02",
        category: "Positive",
        description: "Submit the quiz after answering all questions.",
        steps: "Answer all questions correctly and click Submit.",
        expectedResult: "The results section displays the total score, correct answers, incorrect answers, and answer review.",
    },
    {
        id: "TC03",
        category: "Negative",
        description: "Submit the quiz with unanswered questions.",
        steps: "Leave one or more questions unanswered and click Submit.",
        expectedResult: "An error message displays the number of unanswered questions, and the results are not displayed.",
    },
    {
        id: "TC04",
        category: "Negative",
        description: "Initialize with an invalid correct answer.",
        steps: "Set a question's correct answer to a value that does not exist in its options.",
        expectedResult: "Question validation fails, an error is logged, and the quiz does not initialize.",
    },
    {
        id: "TC05",
        category: "Edge",
        description: "Initialize with an empty questions array.",
        steps: "Provide an empty questions array and initialize the quiz.",
        expectedResult: "Question validation fails, and the quiz does not initialize.",
    },
    {
        id: "TC06",
        category: "Edge",
        description: "Navigate beyond the first and last questions.",
        steps: "Click Previous on the first question and Next on the last question.",
        expectedResult: "Navigation is prevented, and the current question remains unchanged.",
    },
    {
        id: "TC07",
        category: "Failure",
        description: "Initialize with missing HTML elements.",
        steps: "Remove a required HTML element and initialize the quiz.",
        expectedResult: "The missing element ID is reported in the console, and quiz initialization stops.",
    },
    {
        id: "TC08",
        category: "Failure",
        description: "Attempt to render a question at an invalid index.",
        steps: "Set currentIndex to an index outside the questions array and call renderQuestion().",
        expectedResult: "An error message is logged, and the function returns without rendering a question.",
    },
];

console.log("Quiz Application Test Cases");

for (const test of testCases) {
    console.log("-----------------------------------");
    console.log(`Test ID: ${test.id}`);
    console.log(`Category: ${test.category}`);
    console.log(`Description: ${test.description}`);
    console.log(`Steps: ${test.steps}`);
    console.log(`Expected Result: ${test.expectedResult}`);
}