// Data arrays
const greetings = [
    "Hello, world!",
    "Hey there, friend!",
    "Greetings, traveler!",
    "Hi! Ready for a new day?",
    "Welcome, curious soul!"
  ];

  const advice = [
    "Trust the process.",
  "Stay curious and keep learning.",
  "Small steps every day lead to big results.",
  "Don’t fear mistakes—they are proof of progress.",
  "Believe in yourself, you’ve got this."
];

const closings = [
    "Go make today amazing!",
  "Your future self will thank you.",
  "Now, take a deep breath and shine.",
  "The world is waiting for your greatness.",
  "Keep going—you’re unstoppable!"
];

// Function to get a random item from an array
function getRandomMessagePart(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Function to generate a random message
function generateMessage() {
    const greeting = getRandomMessagePart(greetings);
    const tip = getRandomMessagePart(advice);
    const closing = getRandomMessagePart(closings);
  
    return `${greeting} ${tip} ${closing}`;
}

// Function to display the message in the console
console.log(generateMessage());