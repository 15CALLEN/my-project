/**
 * Greets a user by name.
 * @param {string} name
 * @returns {string}
 */
function greet(name) {
  if (!name) {
    return "Hello, world!";
  }
  return `Hello, ${name}!`;
}

function main() {
  const message = greet(process.argv[2]);
  console.log(message);
}

main();
