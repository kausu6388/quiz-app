const mongoose = require("mongoose");
const User = require("../models/User");
const Quiz = require("../models/Quiz");

const MONGO_URI = "mongodb://127.0.0.1:27017/quizDB";

const quizData = [
  {
    title: "Data Structures & Algorithms (DSA)",
    description: "Test your core DSA concepts including Arrays, Trees, Graphs, sorting, and dynamic programming.",
    questions: [
      { questionText: "Which data structure operates on a Last In First Out (LIFO) principle?", options: ["Queue", "Stack", "Tree", "Graph"], correctAnswer: "Stack" },
      { questionText: "What is the worst-case time complexity of QuickSort?", options: ["O(n log n)", "O(n)", "O(n^2)", "O(log n)"], correctAnswer: "O(n^2)" },
      { questionText: "Which traversal is used to get nodes of a Binary Search Tree in sorted order?", options: ["Preorder", "Postorder", "Inorder", "Level-order"], correctAnswer: "Inorder" },
      { questionText: "What data structure is used in Breadth-First Search (BFS)?", options: ["Stack", "Queue", "Heap", "Linked List"], correctAnswer: "Queue" },
      { questionText: "The maximum number of nodes in a binary tree of height h where root has height 0 is:", options: ["2^h - 1", "2^(h+1) - 1", "2^h", "2^(h-1)"], correctAnswer: "2^(h+1) - 1" },
      { questionText: "Which sorting algorithm is heavily based on the Divide and Conquer paradigm?", options: ["Insertion Sort", "Merge Sort", "Bubble Sort", "Selection Sort"], correctAnswer: "Merge Sort" },
      { questionText: "What is the time complexity to insert an element at the front of a linked list?", options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"], correctAnswer: "O(1)" },
      { questionText: "Which data structure is primarily used to implement priority queues?", options: ["Array", "Stack", "Queue", "Heap"], correctAnswer: "Heap" },
      { questionText: "What technique is used to solve the Fibonacci sequence efficiently without recalculating overlapping subproblems?", options: ["Greedy", "Backtracking", "Dynamic Programming", "Divide and conquer"], correctAnswer: "Dynamic Programming" },
      { questionText: "Which algorithmic paradigm does Dijkstra's algorithm follow?", options: ["Greedy", "Dynamic Programming", "Divide and conquer", "Backtracking"], correctAnswer: "Greedy" },
      { questionText: "A tree with N vertices has exactly how many edges?", options: ["N", "N-1", "N+1", "2N"], correctAnswer: "N-1" },
      { questionText: "What is the typical time complexity for a binary search on a sorted array?", options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], correctAnswer: "O(log n)" },
      { questionText: "Which graph representation is best for checking edge existence between two nodes quickly?", options: ["Adjacency List", "Adjacency Matrix", "Edge List", "Adjacency Set"], correctAnswer: "Adjacency Matrix" },
      { questionText: "Which collision resolution technique involves looking at the next empty slot in a hash table?", options: ["Chaining", "Linear Probing", "Quadratic Probing", "Double Hashing"], correctAnswer: "Linear Probing" },
      { questionText: "A connected graph without any cycles is called a:", options: ["Bipartite Graph", "Directed Acyclic Graph", "Tree", "Forest"], correctAnswer: "Tree" },
      { questionText: "What is the time complexity of deleting a node from a binary search tree in the worst case?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], correctAnswer: "O(n)" },
      { questionText: "Which of the following is not a stable sorting algorithm?", options: ["Merge Sort", "Insertion Sort", "Bubble Sort", "Quick Sort"], correctAnswer: "Quick Sort" },
      { questionText: "What problem occurs when a recursive function doesn't have a proper base case?", options: ["Compilation Error", "Segmentation Fault", "Stack Overflow", "Heap Overflow"], correctAnswer: "Stack Overflow" },
      { questionText: "To find the shortest path in an unweighted graph, which algorithm is optimal?", options: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], correctAnswer: "BFS" },
      { questionText: "Which algorithmic paradigm does the 'N Queens' problem typically use?", options: ["Divide and Conquer", "Dynamic Programming", "Greedy", "Backtracking"], correctAnswer: "Backtracking" },
    ]
  },
  {
    title: "Database Management Systems (DBMS)",
    description: "Dive into relational databases, SQL queries, normalization, and transaction properties.",
    questions: [
      { questionText: "What does ACID stand for in the context of databases?", options: ["Atomicity, Consistency, Isolation, Durability", "Accuracy, Consistency, Integration, Durability", "Atomicity, Concurrency, Isolation, Durability", "Accessibility, Consistency, Isolation, Durability"], correctAnswer: "Atomicity, Consistency, Isolation, Durability" },
      { questionText: "Which normal form ensures that there are no transitive dependencies?", options: ["1NF", "2NF", "3NF", "BCNF"], correctAnswer: "3NF" },
      { questionText: "What command is used to remove all records from a table without logging individual row deletions?", options: ["DELETE", "DROP", "TRUNCATE", "REMOVE"], correctAnswer: "TRUNCATE" },
      { questionText: "A primary key combined with a foreign key creates what kind of relationship between two tables?", options: ["One-to-One", "One-to-Many", "Many-to-Many", "Parent-Child"], correctAnswer: "Parent-Child" },
      { questionText: "Which SQL clause is used to filter the results of a GROUP BY aggregate?", options: ["WHERE", "HAVING", "FILTER", "SORT BY"], correctAnswer: "HAVING" },
      { questionText: "What type of join returns all rows from the right table, and matching rows from the left?", options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN"], correctAnswer: "RIGHT JOIN" },
      { questionText: "Which index type is specifically designed so that the logical order of rows matches the physical order?", options: ["Clustered Index", "Non-clustered Index", "Unique Index", "Bitmap Index"], correctAnswer: "Clustered Index" },
      { questionText: "What is a view in SQL?", options: ["A materialized table", "A virtual table based on a SELECT query", "A database trigger", "A stored procedure"], correctAnswer: "A virtual table based on a SELECT query" },
      { questionText: "Which property ensures a transaction either fully completes or does not occur at all?", options: ["Atomicity", "Consistency", "Isolation", "Durability"], correctAnswer: "Atomicity" },
      { questionText: "What is the purpose of the COMMIT command?", options: ["Undo changes", "Save changes permanently to disk", "Create a savepoint", "Begin a new transaction"], correctAnswer: "Save changes permanently to disk" },
      { questionText: "Which of the following is considered DDL (Data Definition Language)?", options: ["SELECT", "INSERT", "CREATE", "UPDATE"], correctAnswer: "CREATE" },
      { questionText: "What is the maximum number of clustered indexes a table can have?", options: ["Unlimited", "255", "1", "10"], correctAnswer: "1" },
      { questionText: "In an ER diagram, an entity is typically represented by a:", options: ["Diamond", "Circle", "Rectangle", "Ellipse"], correctAnswer: "Rectangle" },
      { questionText: "Which SQL operator is used to search for a specified pattern in a column?", options: ["BETWEEN", "LIKE", "IN", "EXISTS"], correctAnswer: "LIKE" },
      { questionText: "What is a transaction log primarily used for?", options: ["Query optimization", "Database security", "Data recovery", "Referential integrity"], correctAnswer: "Data recovery" },
      { questionText: "Which anomaly occurs when deleting a row causes unintended data loss across multiple attributes?", options: ["Insertion anomaly", "Deletion anomaly", "Update anomaly", "Read anomaly"], correctAnswer: "Deletion anomaly" },
      { questionText: "SQL stands for:", options: ["System Query Language", "Structured Query Language", "Standard Query Language", "Server Query Language"], correctAnswer: "Structured Query Language" },
      { questionText: "When joining two tables without any ON condition, preventing the engine from filtering, you get a:", options: ["Cartesian Product (Cross Join)", "Inner Join", "Natural Join", "Outer Join"], correctAnswer: "Cartesian Product (Cross Join)" },
      { questionText: "Which of the following keys is used to uniquely identify each row in a relational database table?", options: ["Foreign Key", "Composite Key", "Primary Key", "Alternate Key"], correctAnswer: "Primary Key" },
      { questionText: "Which concurrency control protocol uses locks that can be upgraded and downgraded?", options: ["Timestamp ordering", "Two-Phase Locking (2PL)", "Optimistic concurrency", "Multiversion concurrency control"], correctAnswer: "Two-Phase Locking (2PL)" },
    ]
  },
  {
    title: "Operating Systems (OS)",
    description: "Challenge your understanding of processes, memory management, file systems, and concurrency.",
    questions: [
      { questionText: "Which component of an OS directly interacts with the hardware?", options: ["Shell", "Kernel", "Compiler", "GUI"], correctAnswer: "Kernel" },
      { questionText: "What is a process taking place in an OS?", options: ["A file stored on disk", "A program in memory in execution", "A block of code", "A hardware component"], correctAnswer: "A program in memory in execution" },
      { questionText: "Which scheduling algorithm assigns CPU time in fixed time quantums circularly?", options: ["First Come First Serve", "Shortest Job First", "Round Robin", "Priority Scheduling"], correctAnswer: "Round Robin" },
      { questionText: "What condition is NOT necessary for a deadlock to occur?", options: ["Mutual Exclusion", "Hold and Wait", "Preemption", "Circular Wait"], correctAnswer: "Preemption" },
      { questionText: "What is the primary purpose of Virtual Memory?", options: ["To speed up the CPU", "To allow execution of processes larger than physical memory", "To backup data", "To increase hard drive storage"], correctAnswer: "To allow execution of processes larger than physical memory" },
      { questionText: "What mechanism is used to resolve page faults?", options: ["Demand Paging", "Segmentation", "Swapping", "Thrashing"], correctAnswer: "Demand Paging" },
      { questionText: "A semaphore is a variable used primarily to solve what problem?", options: ["Memory Leaks", "CPU Scheduling", "Process Synchronization", "Disk fragmentation"], correctAnswer: "Process Synchronization" },
      { questionText: "Thrashing occurs when:", options: ["The CPU is idle", "A process executes infinitely", "The system spends more time paging than executing", "A deadlock cannot be resolved"], correctAnswer: "The system spends more time paging than executing" },
      { questionText: "Which system call creates a new ongoing process in Unix/Linux?", options: ["exec()", "fork()", "wait()", "clone()"], correctAnswer: "fork()" },
      { questionText: "Which of the following memory management strategies suffers from external fragmentation?", options: ["Paging", "Segmentation", "Swapping", "Virtual Memory"], correctAnswer: "Segmentation" },
      { questionText: "The address generated by the CPU is referred to as:", options: ["Physical Address", "Logical Address", "MAC Address", "Absolute Address"], correctAnswer: "Logical Address" },
      { questionText: "What is meant by Belady's Anomaly?", options: ["Page faults increase as frames decrease", "Page faults increase as frames increase", "CPU utilization decreases as threads increase", "Memory leaks increase over time"], correctAnswer: "Page faults increase as frames increase" },
      { questionText: "In a multithreaded process, threads share:", options: ["Stack", "Registers", "Heap and Code section", "Program Counter"], correctAnswer: "Heap and Code section" },
      { questionText: "An operating system's main defense against unauthorized access is:", options: ["Process Scheduling", "Protection and Security rings", "Memory management", "Disk Formatting"], correctAnswer: "Protection and Security rings" },
      { questionText: "Which cache mapping technique allows any main memory block to be mapped to any cache line?", options: ["Direct Mapping", "Associative Mapping", "Set-Associative Mapping", "Index Mapping"], correctAnswer: "Associative Mapping" },
      { questionText: "TLB stands for:", options: ["Translation Lookaside Buffer", "Transaction Logic Block", "Translation Link Base", "Transfer Logical Block"], correctAnswer: "Translation Lookaside Buffer" },
      { questionText: "Spooling refers to:", options: ["Simultaneous Peripheral Operations On-Line", "Sequential Printing Of Operating Logs", "System Program Object Options Line", "Standard Peripheral Output Operating Level"], correctAnswer: "Simultaneous Peripheral Operations On-Line" },
      { questionText: "Which context switch takes more time?", options: ["Switching between threads", "Switching between processes", "Switching between user and kernel mode", "They take the same time"], correctAnswer: "Switching between processes" },
      { questionText: "A zombie process in Linux is one that has:", options: ["Terminated but whose parent hasn't reaped it via wait()", "Been sleeping for a very long time", "Gotten trapped in an infinite hardware loop", "Consumes 100% CPU"], correctAnswer: "Terminated but whose parent hasn't reaped it via wait()" },
      { questionText: "What translates logical addresses to physical addresses?", options: ["CPU", "ALU", "MMU (Memory Management Unit)", "DMA Controller"], correctAnswer: "MMU (Memory Management Unit)" },
    ]
  },
  {
    title: "Frontend Web Development",
    description: "A comprehensive quiz covering HTML, CSS natively, Javascript in the browser, and React concepts.",
    questions: [
      { questionText: "What does HTML stand for?", options: ["Hyper Text Preprocessor", "Hyper Text Markup Language", "Hyper Tool Multi Language", "Hyperlinks and Text Markup Language"], correctAnswer: "Hyper Text Markup Language" },
      { questionText: "Which of the following is correct CSS syntax to select an element with id 'header'?", options: [".header", "#header", "*header", "header"], correctAnswer: "#header" },
      { questionText: "Which CSS property is used to change the text color of an element?", options: ["fgcolor", "text-color", "color", "font-color"], correctAnswer: "color" },
      { questionText: "Which lifecycle method in a class-based React component runs after the component mounts?", options: ["componentWillMount", "componentDidMount", "componentDidUpdate", "componentWillUnmount"], correctAnswer: "componentDidMount" },
      { questionText: "In React hooks, which hook is used to run side effects?", options: ["useState", "useContext", "useReducer", "useEffect"], correctAnswer: "useEffect" },
      { questionText: "What is the purpose of the 'alt' attribute on an image tag?", options: ["To define the image URL", "To display text if the image fails to load", "To change image styling", "To handle click events"], correctAnswer: "To display text if the image fails to load" },
      { questionText: "What is the default display property of a block level element?", options: ["inline", "block", "inline-block", "flex"], correctAnswer: "block" },
      { questionText: "Given `box-sizing: border-box`, what does the width property apply to?", options: ["Content only", "Content + padding + borders", "Content + margins", "Borders only"], correctAnswer: "Content + padding + borders" },
      { questionText: "In JS, how do you add an event listener to a DOM element assigned to 'btn'?", options: ["btn.on Event()", "btn.addListener()", "btn.addEventListener()", "btn.attachEvent()"], correctAnswer: "btn.addEventListener()" },
      { questionText: "Which of the following results in a Javascript NaN?", options: ["1 / 0", "Number('hello')", "parseInt('12')", "Math.sqrt(16)"], correctAnswer: "Number('hello')" },
      { questionText: "In CSS Grid, what property defines the size of columns?", options: ["grid-template-columns", "grid-column-layout", "grid-columns", "template-columns"], correctAnswer: "grid-template-columns" },
      { questionText: "What is the virtual DOM in React?", options: ["A direct copy of the browser's DOM stored in memory", "A representation of the UI kept in memory and synced with the real DOM", "A backend server structure", "A type of database"], correctAnswer: "A representation of the UI kept in memory and synced with the real DOM" },
      { questionText: "In React, how do you pass data from a parent component to a child component?", options: ["Through state", "Through context", "Through props", "Through local storage"], correctAnswer: "Through props" },
      { questionText: "Which HTML5 semantic element represents a standalone, independent piece of content?", options: ["<section>", "<div>", "<article>", "<aside>"], correctAnswer: "<article>" },
      { questionText: "What CSS property creates space outside the border of an element?", options: ["padding", "margin", "gap", "spacing"], correctAnswer: "margin" },
      { questionText: "What does the JS `Array.map()` function do?", options: ["Modifies the original array", "Creates a new array populated with the results of a function", "Filters array elements based on a condition", "Returns a single reduced value"], correctAnswer: "Creates a new array populated with the results of a function" },
      { questionText: "What is the primary usage of localStorage in the browser?", options: ["To store data that is cleared when the tab closes", "To store cookies", "To store key-value pairs persistently across browser sessions", "To encrypt user passwords"], correctAnswer: "To store key-value pairs persistently across browser sessions" },
      { questionText: "React relies heavily on what language extension allowing HTML inside Javascript?", options: ["TypeScript", "Babel", "JSX", "SCSS"], correctAnswer: "JSX" },
      { questionText: "What is CSS Flexbox primarily designed for?", options: ["Two-dimensional layouts spanning both columns and rows", "Styling text fonts efficiently", "One-dimensional layouts in a row or column", "Drawing vector shapes"], correctAnswer: "One-dimensional layouts in a row or column" },
      { questionText: "When comparing variable types and values strictly in Javascript, you use:", options: ["=", "==", "===", "!=="], correctAnswer: "===" },
    ]
  },
  {
    title: "Backend Web Development",
    description: "Assess your knowledge covering Node.js, Express, REST APIs, JSON Web Tokens, and web security.",
    questions: [
      { questionText: "Which JavaScript runtime environment allows executing JS code outside a browser?", options: ["React", "Angular", "Node.js", "Express"], correctAnswer: "Node.js" },
      { questionText: "What does HTTP stand for?", options: ["Hypertext Transfer Protocol", "Hyper Tool Transfer Protocol", "Hyperlink Transfer Technology", "Hypertext Transit Protocol"], correctAnswer: "Hypertext Transfer Protocol" },
      { questionText: "What HTTP method is considered idempotent and is used to retrieve data?", options: ["POST", "PUT", "DELETE", "GET"], correctAnswer: "GET" },
      { questionText: "Which variable in Express gives you access to the data sent in the request URL parameters?", options: ["req.body", "req.params", "req.query", "res.locals"], correctAnswer: "req.params" },
      { questionText: "What is a RESTful API?", options: ["An API that sleeps to save energy", "An API using XML only", "An architectural style defining a set of constraints for web services", "A graph-based querying API"], correctAnswer: "An architectural style defining a set of constraints for web services" },
      { questionText: "What tool is primarily used as an object data modeling (ODM) library for MongoDB and Node.js?", options: ["Express", "Mongoose", "Apollo", "Prisma"], correctAnswer: "Mongoose" },
      { questionText: "A common status code for 'Not Found' is:", options: ["200", "401", "404", "500"], correctAnswer: "404" },
      { questionText: "Which part of a JWT (JSON Web Token) contains the actual claims/payload?", options: ["Header", "Payload", "Signature", "Footer"], correctAnswer: "Payload" },
      { questionText: "What is the purpose of bcrypt?", options: ["To generate JWTs", "To hash passwords securely", "To encrypt credit card numbers", "To validate email addresses"], correctAnswer: "To hash passwords securely" },
      { questionText: "Middleware in Express.js refers to:", options: ["Hardware bridging networks", "Functions that have access to req, res, and the next() function", "Database indexing techniques", "Frontend state management"], correctAnswer: "Functions that have access to req, res, and the next() function" },
      { questionText: "Which HTTP status code signifies an Internal Server Error?", options: ["400", "403", "500", "502"], correctAnswer: "500" },
      { questionText: "In MongoDB, what format is used to store unstructured documents?", options: ["BSON", "XML", "CSV", "SQL Rows"], correctAnswer: "BSON" },
      { questionText: "What does CORS stand for?", options: ["Cross-Origin Resource Sharing", "Central Object Reference System", "Control Origin Request Server", "Cross-Object Request Sender"], correctAnswer: "Cross-Origin Resource Sharing" },
      { questionText: "Express.js uses `app.listen()` to:", options: ["Start polling the database", "Start a UNIX server on a port", "Bind and listen for connections on the specified host and port", "Close internet connections"], correctAnswer: "Bind and listen for connections on the specified host and port" },
      { questionText: "What package is commonly used to load environment variables from a .env file?", options: ["env-loader", "dotenv", "node-env", "cross-env"], correctAnswer: "dotenv" },
      { questionText: "In a REST API, what method is generally used to create a completely new resource?", options: ["GET", "PUT", "PATCH", "POST"], correctAnswer: "POST" },
      { questionText: "Which architecture separates application data, user interface, and logical control?", options: ["Microservices", "MVC (Model-View-Controller)", "Serverless", "Monolith architecture"], correctAnswer: "MVC (Model-View-Controller)" },
      { questionText: "Rate limiting is primarily used to prevent:", options: ["SQL Injections", "Cross-Site Scripting (XSS)", "Denial of Service (DoS) and Brute force attacks", "Memory leaks"], correctAnswer: "Denial of Service (DoS) and Brute force attacks" },
      { questionText: "A Promise in Javascript conceptually resolves into:", options: ["A sync blocking task", "Pending, Fulfilled, or Rejected states", "A callback hell structure", "Null memory"], correctAnswer: "Pending, Fulfilled, or Rejected states" },
      { questionText: "What does the package.json file manage in a Node object?", options: ["Environment variables", "Dependencies, app metadata, and scripts", "Database schemas", "HTML layouts"], correctAnswer: "Dependencies, app metadata, and scripts" },
    ]
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB for Bulk Seeding...");

    // 1. Get or create Admin user to assign these quizzes
    let user = await User.findOne({ email: "admin@quizvault.com" });
    if (!user) {
      console.log("Admin user not found. Please run regular seed.js first, or make sure one exists.");
      // Just grab any user just in case
      user = await User.findOne({});
      if (!user) throw new Error("No users exist to assign quizzes to");
    }

    // 2. Clear old quizzes that match these exact titles
    const titles = quizData.map(q => q.title);
    await Quiz.deleteMany({ title: { $in: titles } });
    console.log(`Deleted existing quizzes matching these titles.`);

    // 3. Insert the large quizzes
    const quizzesToInsert = quizData.map(quiz => ({
      ...quiz,
      creator: user._id
    }));

    await Quiz.insertMany(quizzesToInsert);
    
    console.log(`Successfully seeded ${quizzesToInsert.length} quizzes!`);
    console.log("The quizzes are loaded with 20 questions each.");
    process.exit(0);
  } catch (error) {
    console.error("Error Bulk Seeding Database:", error);
    process.exit(1);
  }
};

seedData();
