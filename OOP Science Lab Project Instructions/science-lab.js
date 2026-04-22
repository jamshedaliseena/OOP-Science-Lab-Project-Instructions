/* Task 1: Compile Participant Details with Shorthand Property Names */
// TODO: Construct an object named `participant` with properties for `name`, `age`, and `studyField`. Utilize shorthand property names to simplify your code.



const name = "Jamshed";
const age = 25;
const studyField = "Computer Science";

const participant = { name, age, studyField };



/* Task 2: Implement a Shorthand Function for Participant Info */
// TODO: Copy the `participant` object by adding a shorthand method named `displayInfo` that prints the participant's details using `this` and a template string.


const participantWithMethod = {
  ...participant,
  displayInfo() {
    console.log(`Name: ${this.name}, Age: ${this.age}, Field: ${this.studyField}`);
  }
};



/* Task 3: Implement a Same Shorthand Arrow Function for Participant Info */
// TODO: Echo the above task with an arrow function. Observe the behavior of `this` and explain your findings.
/*
 * Observations:
 * TODO: Explain here.
 */

const participantWithArrow = {
  ...participant,
  displayInfo: () => {
    console.log(`Name: ${this.name}, Age: ${this.age}, Field: ${this.studyField}`);
  }
};

participantWithArrow.displayInfo();

/*
 * Observations:
 * Arrow functions do NOT have their own `this`.
 * Instead, they use `this` from the surrounding (lexical) scope.
 * In this case, `this` does NOT refer to the object (participantWithArrow),
 * so the values will be undefined (or from global scope).
 *
 * Conclusion:
 * Regular method syntax should be used when you need `this` to refer to the object.
 */



/* Task 4: Using Computed Property Names */
// TODO: Implement a function named `updateParticipantInfo` that takes a property name and value as arguments alongside an object and returns a new object with that property dynamically set.



function updateParticipantInfo(obj, key, value) {
  return {
    ...obj,
    [key]: value
  };
}

// Example usage:
const updatedParticipant = updateParticipantInfo(participant, "age", 30);
console.log(updatedParticipant);