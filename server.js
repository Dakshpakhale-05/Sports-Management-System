let users = [];
let registrations = [];   // store all registrations

const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));  // Serve public folder

// ------------------- LOGIN -------------------

app.post("/login", (req, res) => {
    const { username, password } = req.body;

    console.log("Login attempt:", username, password);
    console.log("All users:", users);

    const user = users.find(
        u => u.username === username && u.password === password
    );

    if (user) {
        res.redirect("/dashboard.html");
    } else {
        res.send(`
            <h2 style="color:red; text-align:center;">
                Invalid username or password
            </h2>
            <div style="text-align:center;">
                <a href="/login.html">Try Again</a>
            </div>
        `);
    }
});


// ------------------- REGISTER -------------------
app.post("/registerUser", (req, res) => {
    const { username, password } = req.body;

    // user save
    users.push({ username, password });

    console.log("Registered Users:", users);

    // sirf success page show karo
    res.sendFile(path.join(__dirname, "public", "register-success.html"));
});


// ------------------logout-------------
app.get("/logout", (req, res) => {
    // If you are using sessions later, destroy them here
    // req.session.destroy();

    res.redirect("/login.html");
});


// ------------------- EVENTS REGISTER -------------------

app.post("/registerEvent", (req, res) => {
    const { sport, name, age, gender, phone } = req.body;

    // Save participant
    registrations.push({
        sport,
        name,
        age,
        gender,
        phone
    });

    res.redirect(
        `/success.html?sport=${sport}&name=${name}&age=${age}&gender=${gender}&phone=${phone}`
    );
});
// ----------------------view registration----------------
app.get("/registrations", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "registrations.html"));
  });
  
  // API for data
  app.get("/api/registrations", (req, res) => {
    res.json(registrations);
  });
  


// ------------------- ROUTES TO HTML FILES -------------------

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));

});

app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "register.html"));
});

app.get("/dashboard", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

app.get('/events', (req, res) => {
    res.sendFile(__dirname + '/public/events.html');
});
app.get("/sport.html", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "sport.html"));
});


// ------------------- START SERVER -------------------

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
