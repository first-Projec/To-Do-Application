const express = require("express");
const mongodb = require("mongodb").MongoClient;
const cors = require("cors");

const app = express();

const databaseConnection = "mongodb://127.0.0.1:27017"

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API end points

app.get('/', (req, res) => {
    res.send("server working !");
    res.end();

});

app.get("/users", (req, res) => {
    mongodb.connect(databaseConnection).then(clientObj => {
        var database = clientObj.db("to-do");
        database.collection("users").find({}).toArray().then(document => {
            res.send(document);
            res.end();
        })
    })

});

app.post("/user-register", (req, res) => {
    const data = {
        user_id: req.body.user_id,
        user_name: req.body.user_name,
        password: req.body.password,
        email: req.body.email
    }

    mongodb.connect(databaseConnection).then(clientObj => {
        var database = clientObj.db("to-do");
        database.collection("users").insertOne(data).then(() => {
            console.log("User Inserted");
            res.end();
        })
    })
});

app.get("/appointments", (req, res) => {
    mongodb.connect(databaseConnection).then(clientObj => {
        var database = clientObj.db("to-do")
        database.collection("appointments").find({}).toArray().then(document => {
            res.send(document)
        })
    })
})

app.get('/appointments/:userid', (req, res) => {
    mongodb.connect(databaseConnection).then(clientObj => {
        var database = clientObj.db("to-do");
        database.collection("appointments").find({ user_id: req.params.userid }).toArray().then(document => {
            res.send(document);
            res.end();
        })
    })

});

app.get('/appointment/:id', (req, res) => {
    mongodb.connect(databaseConnection).then(clientObj => {
        var database = clientObj.db("to-do");
        database.collection("appointments").findOne({ appointment_id: parseInt(req.params.id) }).then(document => {
            res.send(document);
            res.end();
        })
    })

});


app.post("/add-appointment", (req, res) => {

    const obj = {
        appointment_id: parseInt(req.body.appointment_id),
        title: req.body.title,
        description: req.body.description,
        date: new Date(req.body.date),
        user_id: req.body.user_id
    }

    mongodb.connect(databaseConnection).then(clientObj => {
        var database = clientObj.db("to-do");
        database.collection("appointments").insertOne(obj).then(() => {
            console.log("appointment Added");
            res.end();
        })
    })

});

app.put('/edit-appointment/:id', (req, res) => {

    const obj = {
        appointment_id: parseInt(req.body.appointment_id),
        title: req.body.title,
        description: req.body.description,
        date: new Date(req.body.date),
        user_id: req.body.user_id
    }

    mongodb.connect(databaseConnection).then(clientObj => {
        var database = clientObj.db("to-do");
        database.collection("appointments").updateOne({ appointment_id: parseInt(req.params.id) }, { $set: obj }).then(() => {
            console.log("Appointment Updated");
            res.end();

        })
    })


});


app.delete('delete-appointment/:id', (req, res) => {
    mongodb.connect(databaseConnection).then(clientObj => {
        var database = clientObj.db("to-do");
        database.collection("appointments").deleteOne({ appointment_id: parseInt(req.params.id) }).then(() => {
            console.log("Appointment Deleted");
            res.end();

        })
    })

})

app.listen('3030', () => {
    console.log("Server Connected");

});