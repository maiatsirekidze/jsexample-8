// Given a paragraph, return a new paragraph where the first letter of each sentence is capitalized.

// All other characters should be preserved.
// Sentences can end with a period (.), one or more question marks (?), or one or more exclamation points (!).
//  პირობის მიხედვით უნდა გავაკეთოთ სრტინგის პირველი ასო დაიწეროს დიდი ასოთინ 
function capitalize(paragraph) {
  return paragraph.replace(/(^\s*\w|[.!?]\s*\w)/g, match => match.toUpperCase());
}

console.log(capitalize("this is a simple sentence. here is another one! is it working?"));