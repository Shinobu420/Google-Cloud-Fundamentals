/**
 * FaaS Simulation: Discrete Functions for To-Do Management
 */

/**
 * Function 1: getTasks
 * Returns a list of imaginary tasks from a simulated database.
 * Trigger: HTTP GET
 */
exports.getTasks = (req, res) => {
  // Simulating data retrieval
  const tasks = [
    { id: 1, text: 'Cloud Computing Projekt abschließen', done: false },
    { id: 2, text: 'FaaS Konzepte verstehen', done: true },
    { id: 3, text: 'Google Cloud Functions testen', done: false }
  ];

  res.set('Access-Control-Allow-Origin', '*');
  res.status(200).json(tasks);
};

/**
 * Function 2: addTask
 * Simulates adding a new task to a database.
 * Trigger: HTTP POST
 */
exports.addTask = (req, res) => {
  // Enable CORS
  res.set('Access-Control-Allow-Origin', '*');

  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'POST');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.set('Access-Control-Max-Age', '3600');
    res.status(204).send('');
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).send('Only POST requests are accepted');
    return;
  }

  const taskText = req.body.text || 'Neue Aufgabe';
  
  // Simulating a database save
  const newTask = {
    id: Math.floor(Math.random() * 1000) + 10,
    text: taskText,
    done: false,
    timestamp: new Date().toISOString()
  };

  console.log(`Adding new task: ${taskText}`);
  
  res.status(201).json({
    message: 'Task erfolgreich hinzugefügt (simuliert)',
    task: newTask
  });
};
