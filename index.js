const textElement = document.getElementById("text");
const button = document.getElementById("btn");

button.addEventListener("click", function() {
  
  textElement.innerText = "JavaScript is running!";
  button.innerText = "Done!";
});

//The script tag is kept before the closing tag of the body to ensure that the HTML elements are loaded before the JavaScript runs.

// without script
x = 10;
console.log(x); 

function test() {
  y = 20; 
}

test();
console.log(y);


//with strict mode
try{
x = 10;
console.log(x); 

function test() {
  y = 20; 
}

test();
console.log(y);
}  catch (error) {
  console.error("Error found:", error.message); 
}
// In non-strict mode, When you write (x = 10) without using let or const, JavaScript assumes you want to create a global variable.
// It automatically creates x and attaches it to the global window object.
// It does the same for y inside the function. Even though y is inside a function2, because you didn't declare it, it leaks out and becomes available everywhere in your code.
//The code runs without errors, but it pollutes the global scope, which is bad practice


// Strict mode prohibits the use of undeclared variable
// When the computer reads x = 10, it looks for a declaration (let or const).
// Since it cannot find one, it throws a ReferenceError.
// The code crashes immediately at the first line to alert you that you made a mistake.

// modern developers prefers strict mode because it prevents typos



function welcomeUser(name = "Guest", isMember) {
  
  //This checks if the user is a member
  if (isMember === true) {
    console.log(`Welcome back, VIP ${name}!`);
  } else {
    console.log(`Hello and welcome, ${name}!`);
  }
}

//The 4 Function Calls 

welcomeUser("Shaida", true);

welcomeUser("Rashida", false);

welcomeUser("Hassan", true);

welcomeUser();




function getGradeAndComment(score) {
   
  if (score >= 90) {
    return { grade: "A", comment: "Outstanding! Keep it up!" };
  } 
  else if (score >= 80) {
    return { grade: "B", comment: "Very good room to reach A" };
  } 
  else if (score >= 70) {
    return { grade: "C", comment: "Good effort aim higher next time" };
  } 
  else if (score >= 60) {
    return { grade: "D", comment: "Passing but needs improvement" };
  } 
  else {
    return { grade: "F", comment: "You need to study more" };
  }
}

//Testing the 6 different scores

console.log("59:", getGradeAndComment(59));    
// Output: F (Because 59 < 60)

console.log("60:", getGradeAndComment(60));    
// Output: D (Because 60 is >= 60)

console.log("89.9:", getGradeAndComment(89.9)); 
// Output: B (Because it's not quite 90)

console.log("90:", getGradeAndComment(90));    
// Output: A (Boundary check)

console.log("100:", getGradeAndComment(100));  
// Output: A 

