export type Difficulty = "easy" | "medium" | "hard";

export interface OutputQuestion {
  id: string;
  code: string;
  options: string[];
  answer: number;
  explanation: string;
  difficulty: Difficulty;
  wrongMessages?: string[];
}

export const outputOracleQuestions: OutputQuestion[] = [
  {
    id: "o1",
    code: `int x = 10;\nint y = 5;\nprintf("%d", x + y * 2);`,
    options: ["30", "20", "25", "Error"],
    answer: 1,
    explanation: "Multiplication happens before addition. 5 × 2 = 10, then 10 + 10 = 20.",
    difficulty: "easy",
  },
  {
    id: "o2",
    code: `int a = 7;\nprintf("%d", a % 3);`,
    options: ["1", "2", "3", "0"],
    answer: 0,
    explanation: "Modulus returns the remainder. 7 divided by 3 leaves 1.",
    difficulty: "easy",
  },
  {
    id: "o3",
    code: `int i = 5;\nprintf("%d %d", i++, ++i);`,
    options: ["5 7", "6 7", "5 6", "Undefined"],
    answer: 3,
    explanation: "Modifying i twice between sequence points is undefined behavior in C.",
    difficulty: "hard",
  },
  {
    id: "o4",
    code: `int a = 10, b = 3;\nprintf("%d", a / b);`,
    options: ["3.33", "3", "4", "3.0"],
    answer: 1,
    explanation: "Integer division truncates. 10 / 3 = 3.",
    difficulty: "easy",
  },
  {
    id: "o5",
    code: `int x = 5;\nif (x = 0) printf("A");\nelse printf("B");`,
    options: ["A", "B", "AB", "Error"],
    answer: 1,
    explanation: "x = 0 is assignment, then x is 0 (false), so else runs.",
    difficulty: "medium",
  },
  {
    id: "o6",
    code: `for (int i = 0; i < 3; i++)\n  printf("%d ", i);`,
    options: ["0 1 2 3", "1 2 3", "0 1 2", "0 1 2 "],
    answer: 3,
    explanation: "Loop prints 0, 1, 2 (each followed by a space).",
    difficulty: "easy",
  },
  {
    id: "o7",
    code: `int arr[] = {10, 20, 30};\nprintf("%d", arr[1]);`,
    options: ["10", "20", "30", "Error"],
    answer: 1,
    explanation: "Arrays are 0-indexed. arr[1] is the second element, 20.",
    difficulty: "easy",
  },
  {
    id: "o8",
    code: `int x = 4;\nprintf("%d", x << 1);`,
    options: ["2", "5", "8", "16"],
    answer: 2,
    explanation: "Left shift by 1 multiplies by 2. 4 << 1 = 8.",
    difficulty: "medium",
  },
  {
    id: "o9",
    code: `int i = 0;\nwhile (i < 3) {\n  printf("%d", i);\n  i++;\n}`,
    options: ["012", "123", "0123", "Infinite"],
    answer: 0,
    explanation: "i goes 0, 1, 2, then loop stops. Prints 012.",
    difficulty: "easy",
  },
  {
    id: "o10",
    code: `int a = 5, b = 10;\nprintf("%d", (a > b) ? a : b);`,
    options: ["5", "10", "0", "1"],
    answer: 1,
    explanation: "Ternary: a > b is false, so returns b = 10.",
    difficulty: "medium",
  },
  {
    id: "o11",
    code: `char c = 'A' + 2;\nprintf("%c", c);`,
    options: ["A2", "C", "B", "Error"],
    answer: 1,
    explanation: "'A' is 65. 65 + 2 = 67 = 'C'.",
    difficulty: "medium",
  },
  {
    id: "o12",
    code: `int x = 10;\nif (x > 5 && x < 15) printf("YES");\nelse printf("NO");`,
    options: ["YES", "NO", "YESNO", "Error"],
    answer: 0,
    explanation: "Both conditions true, && evaluates to true. Prints YES.",
    difficulty: "easy",
  },
  {
    id: "o13",
    code: `int sum = 0;\nfor (int i = 1; i <= 4; i++) sum += i;\nprintf("%d", sum);`,
    options: ["6", "10", "8", "4"],
    answer: 1,
    explanation: "1 + 2 + 3 + 4 = 10.",
    difficulty: "medium",
  },
  {
    id: "o14",
    code: `int a = 5;\nint *p = &a;\nprintf("%d", *p + 1);`,
    options: ["5", "6", "Address", "Error"],
    answer: 1,
    explanation: "*p dereferences to 5, plus 1 equals 6.",
    difficulty: "hard",
  },
  {
    id: "o15",
    code: `int i;\nfor (i = 0; i < 5; i++) {\n  if (i == 3) break;\n}\nprintf("%d", i);`,
    options: ["3", "4", "5", "2"],
    answer: 0,
    explanation: "Loop breaks when i is 3, so i stays at 3.",
    difficulty: "medium",
  },
];

export interface BugQuestion {
  id: string;
  title: string;
  code: string;
  bugLines: number[];
  bugs: { line: number; buggy: string; fix: string; explanation: string }[];
  difficulty: Difficulty;
}

export const bugHunterQuestions: BugQuestion[] = [
  {
    id: "b1",
    title: "The Age Check",
    code: `int age;\nprintf("Enter age: ");\nscanf("%d", age);\nif (age = 18) {\n  printf("Eligible");\n}`,
    bugLines: [2, 3],
    bugs: [
      { line: 2, buggy: `scanf("%d", age);`, fix: `scanf("%d", &age);`, explanation: "scanf needs the memory address of the variable." },
      { line: 3, buggy: `if (age = 18)`, fix: `if (age == 18)`, explanation: "= assigns a value. == compares two values." },
    ],
    difficulty: "easy",
  },
  {
    id: "b2",
    title: "The Missing Semicolon",
    code: `int x = 5\nint y = 10;\nprintf("%d", x + y);`,
    bugLines: [0],
    bugs: [{ line: 0, buggy: `int x = 5`, fix: `int x = 5;`, explanation: "Every C statement must end with a semicolon." }],
    difficulty: "easy",
  },
  {
    id: "b3",
    title: "The Infinite Loop",
    code: `int i = 0;\nwhile (i < 10) {\n  printf("%d", i);\n}`,
    bugLines: [2],
    bugs: [{ line: 2, buggy: `printf("%d", i);`, fix: `printf("%d", i); i++;`, explanation: "i never increments, so the loop runs forever." }],
    difficulty: "easy",
  },
  {
    id: "b4",
    title: "Array Out of Bounds",
    code: `int arr[5];\nfor (int i = 0; i <= 5; i++) {\n  arr[i] = i;\n}`,
    bugLines: [1],
    bugs: [{ line: 1, buggy: `for (int i = 0; i <= 5; i++)`, fix: `for (int i = 0; i < 5; i++)`, explanation: "Array indexes go 0..4. Using <= 5 writes past the end." }],
    difficulty: "medium",
  },
  {
    id: "b5",
    title: "Wrong Logical Operator",
    code: `int x = 10;\nif (x > 0 & x < 100) {\n  printf("In range");\n}`,
    bugLines: [1],
    bugs: [{ line: 1, buggy: `if (x > 0 & x < 100)`, fix: `if (x > 0 && x < 100)`, explanation: "& is bitwise AND. Logical AND is &&." }],
    difficulty: "medium",
  },
  {
    id: "b6",
    title: "Integer Division Trap",
    code: `int a = 5, b = 2;\nfloat result = a / b;\nprintf("%.2f", result);`,
    bugLines: [1],
    bugs: [{ line: 1, buggy: `float result = a / b;`, fix: `float result = (float)a / b;`, explanation: "int / int truncates. Cast to float first." }],
    difficulty: "medium",
  },
  {
    id: "b7",
    title: "Missing Return",
    code: `int square(int n) {\n  int r = n * n;\n}\n// main uses square(4)`,
    bugLines: [1],
    bugs: [{ line: 1, buggy: `int r = n * n;`, fix: `return n * n;`, explanation: "Non-void functions must return a value." }],
    difficulty: "easy",
  },
  {
    id: "b8",
    title: "Off By One",
    code: `int sum = 0;\nfor (int i = 1; i < 10; i++) {\n  sum += i;\n}\n// wants sum 1..10`,
    bugLines: [1],
    bugs: [{ line: 1, buggy: `for (int i = 1; i < 10; i++)`, fix: `for (int i = 1; i <= 10; i++)`, explanation: "To include 10, use <= 10." }],
    difficulty: "medium",
  },
  {
    id: "b9",
    title: "Wrong Format Specifier",
    code: `float pi = 3.14;\nprintf("%d", pi);`,
    bugLines: [1],
    bugs: [{ line: 1, buggy: `printf("%d", pi);`, fix: `printf("%f", pi);`, explanation: "%d is for int. Floats use %f." }],
    difficulty: "easy",
  },
  {
    id: "b10",
    title: "Uninitialized Variable",
    code: `int total;\nfor (int i = 1; i <= 5; i++) {\n  total += i;\n}\nprintf("%d", total);`,
    bugLines: [0],
    bugs: [{ line: 0, buggy: `int total;`, fix: `int total = 0;`, explanation: "Local variables must be initialized before use." }],
    difficulty: "medium",
  },
];

export interface FillQuestion {
  id: string;
  code: string;
  blank: string;
  options: string[];
  answer: number;
  visualResult: string;
  explanation: string;
  difficulty: Difficulty;
}

export const fillCodeQuestions: FillQuestion[] = [
  {
    id: "f1",
    code: `for (int i = 1; i ___ 10; i++) {\n  printf("%d ", i);\n}`,
    blank: "___",
    options: ["<", "<=", "==", "!="],
    answer: 1,
    visualResult: "1 2 3 4 5 6 7 8 9 10",
    explanation: "To include 10, use <=.",
    difficulty: "easy",
  },
  {
    id: "f2",
    code: `int x = 5;\nif (x ___ 5) {\n  printf("Match");\n}`,
    blank: "___",
    options: ["=", "==", "!=", "<="],
    answer: 1,
    visualResult: "Match",
    explanation: "== compares two values.",
    difficulty: "easy",
  },
  {
    id: "f3",
    code: `int n;\nscanf("%d", ___n);`,
    blank: "___",
    options: ["*", "&", "@", ""],
    answer: 1,
    visualResult: "reads an integer into n",
    explanation: "scanf needs the address of the variable, using &.",
    difficulty: "easy",
  },
  {
    id: "f4",
    code: `int i = 0;\nwhile (i ___ 3) {\n  printf("%d", i);\n  i++;\n}`,
    blank: "___",
    options: ["<", ">", "==", ">="],
    answer: 0,
    visualResult: "012",
    explanation: "Print while i is less than 3.",
    difficulty: "easy",
  },
  {
    id: "f5",
    code: `int arr[3] = {10, 20, 30};\nprintf("%d", arr[___]);\n// wants 30`,
    blank: "___",
    options: ["0", "1", "2", "3"],
    answer: 2,
    visualResult: "30",
    explanation: "Arrays are 0-indexed. Last element is index 2.",
    difficulty: "easy",
  },
  {
    id: "f6",
    code: `if (x > 0 ___ x < 100) {\n  printf("valid");\n}`,
    blank: "___",
    options: ["&", "&&", "||", "|"],
    answer: 1,
    visualResult: "valid (when both true)",
    explanation: "&& is logical AND; both conditions must hold.",
    difficulty: "medium",
  },
  {
    id: "f7",
    code: `int square(int n) {\n  ___ n * n;\n}`,
    blank: "___",
    options: ["print", "return", "printf", "yield"],
    answer: 1,
    visualResult: "square(5) → 25",
    explanation: "return sends a value back from the function.",
    difficulty: "easy",
  },
  {
    id: "f8",
    code: `for (int i = 10; i ___ 0; i--) {\n  printf("%d ", i);\n}`,
    blank: "___",
    options: ["<", ">", "<=", "!="],
    answer: 1,
    visualResult: "10 9 8 7 6 5 4 3 2 1",
    explanation: "Counting down; loop runs while i > 0.",
    difficulty: "medium",
  },
  {
    id: "f9",
    code: `int i = 1;\ndo {\n  printf("%d ", i);\n  i++;\n} ___ (i <= 3);`,
    blank: "___",
    options: ["while", "until", "if", "for"],
    answer: 0,
    visualResult: "1 2 3",
    explanation: "do-while runs the body first, then checks the condition.",
    difficulty: "medium",
  },
  {
    id: "f10",
    code: `int n = 7;\nif (n % 2 ___ 0) {\n  printf("Even");\n} else {\n  printf("Odd");\n}`,
    blank: "___",
    options: ["=", "==", "!=", ">"],
    answer: 1,
    visualResult: "Odd",
    explanation: "== compares. n % 2 equals 0 for even numbers.",
    difficulty: "easy",
  },
  {
    id: "f11",
    code: `char name[20];\n___("%s", name);`,
    blank: "___",
    options: ["printf", "scanf", "gets", "puts"],
    answer: 1,
    visualResult: "reads a string into name",
    explanation: "scanf with %s reads a whitespace-terminated string.",
    difficulty: "medium",
  },
  {
    id: "f12",
    code: `int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n  sum ___ i;\n}\n// sum should be 15`,
    blank: "___",
    options: ["=", "+=", "==", "+"],
    answer: 1,
    visualResult: "sum = 15",
    explanation: "+= adds the value to sum.",
    difficulty: "medium",
  },
  {
    id: "f13",
    code: `int x = 5;\nx___;\nprintf("%d", x); // prints 6`,
    blank: "___",
    options: ["+", "++", "+=1", "**"],
    answer: 1,
    visualResult: "6",
    explanation: "++ increments the variable by 1.",
    difficulty: "easy",
  },
  {
    id: "f14",
    code: `if (age >= 18) {\n  printf("Adult");\n} ___ {\n  printf("Minor");\n}`,
    blank: "___",
    options: ["elif", "else", "otherwise", "then"],
    answer: 1,
    visualResult: "Adult / Minor",
    explanation: "else handles the false branch.",
    difficulty: "easy",
  },
  {
    id: "f15",
    code: `for (int i = 0; i < 5; i++) {\n  if (i == 3) ___;\n  printf("%d ", i);\n}`,
    blank: "___",
    options: ["continue", "break", "return", "exit"],
    answer: 1,
    visualResult: "0 1 2",
    explanation: "break exits the loop immediately.",
    difficulty: "medium",
  },
];

export interface RapidQuestion {
  q: string;
  options: string[];
  answer: number;
}

export const rapidFireQuestions: RapidQuestion[] = [
  { q: "What symbol ends a C statement?", options: [".", ";", ":", ","], answer: 1 },
  { q: "What does % return?", options: ["Quotient", "Remainder", "Percentage", "Power"], answer: 1 },
  { q: "Which loop runs at least once?", options: ["for", "while", "do-while", "if"], answer: 2 },
  { q: "What does == mean?", options: ["Assign", "Compare equal", "Not equal", "Power"], answer: 1 },
  { q: "First index of a C array?", options: ["1", "0", "-1", "any"], answer: 1 },
  { q: "What does && mean?", options: ["Bitwise AND", "Logical AND", "OR", "NOT"], answer: 1 },
  { q: "Format specifier for int?", options: ["%f", "%s", "%d", "%c"], answer: 2 },
  { q: "Header for printf?", options: ["math.h", "stdio.h", "string.h", "stdlib.h"], answer: 1 },
  { q: "Size of int (typical)?", options: ["1 byte", "2 bytes", "4 bytes", "8 bytes"], answer: 2 },
  { q: "What does \\n do?", options: ["Tab", "Newline", "Null", "Backspace"], answer: 1 },
  { q: "Operator to get address?", options: ["*", "&", "@", "#"], answer: 1 },
  { q: "Operator to dereference?", options: ["*", "&", "->", "."], answer: 0 },
  { q: "Keyword for constant?", options: ["static", "const", "final", "let"], answer: 1 },
  { q: "Function to read a char?", options: ["getchar", "printf", "puts", "gets"], answer: 0 },
  { q: "What does break do?", options: ["Pause", "Skip iteration", "Exit loop", "Restart"], answer: 2 },
  { q: "What does continue do?", options: ["Exit loop", "Skip to next iteration", "Restart program", "Pause"], answer: 1 },
  { q: "Logical NOT operator?", options: ["~", "!", "not", "^"], answer: 1 },
  { q: "%c is for?", options: ["int", "float", "char", "string"], answer: 2 },
  { q: "Ternary operator?", options: ["? :", "if else", "&&", "=="], answer: 0 },
  { q: "Data type for decimals?", options: ["int", "char", "float", "bool"], answer: 2 },
];

export interface FinalBossStep {
  type: "output" | "bug" | "fill" | "logic";
  prompt: string;
  code?: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const finalBossChallenge: FinalBossStep[] = [
  {
    type: "output",
    prompt: "Predict the output",
    code: `int x = 3;\nprintf("%d", x++ * 2);`,
    options: ["6", "8", "9", "Error"],
    answer: 0,
    explanation: "Post-increment: x is used as 3, then becomes 4. 3 * 2 = 6.",
  },
  {
    type: "bug",
    prompt: "What's the bug?",
    code: `int n;\nscanf("%d", n);`,
    options: [
      "Missing semicolon",
      "scanf needs &n",
      "n should be float",
      "No bug",
    ],
    answer: 1,
    explanation: "scanf needs the address of n → &n.",
  },
  {
    type: "fill",
    prompt: "Fill the blank: print 1 to 5",
    code: `for (int i = 1; i ___ 5; i++)\n  printf("%d ", i);`,
    options: ["<", "<=", ">", "!="],
    answer: 1,
    explanation: "<= 5 includes 5.",
  },
  {
    type: "logic",
    prompt: "Which is fastest to find a number in a sorted list of 1000?",
    options: ["Linear search", "Binary search", "Random guessing", "Bubble sort"],
    answer: 1,
    explanation: "Binary search halves the range each time — ~10 steps for 1000.",
  },
];
