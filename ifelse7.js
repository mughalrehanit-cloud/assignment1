const r = require("readline").createInterface({ input: process.stdin, output: process.stdout });

r.question("Enter password: ", p => {
console.log(p === "admin123" ? "Login Successful" : "Wrong Password");
r.close();
});
