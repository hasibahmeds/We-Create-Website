// const uri = `mongodb+srv://${process.env.HS_USER}:${process.env.HS_PASS}@cluster0.dvxxs.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const port = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(express.json());

// const uri =
//   "mongodb+srv://dpool0462:MnGy2pXaOMQ58wed@cluster0.xscpmhd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";


const uri = "mongodb+srv://chadweekboseman1000_user:chadweek@cluster0.ukvpqh1.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  tls: true, // Use TLS for a secure connection
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();


    // const productCollection = client.db("shop").collection("products");
    const productCollection = client.db("developer").collection("websites");


    // send product to database
    app.post("/products", async (req, res) => {
      const product = req.body;
      const result = await productCollection.insertOne(product);
      res.send(result);
    });


    // get products
    app.get('/products', async (req, res) => {
      const query = {};
      const cursor = productCollection.find(query);
      const products = await cursor.toArray();
      res.send(products);
    });


        // get product by id
        app.get('/product/:id', async (req, res) => {
          const id = req.params.id;
          const query = { _id: new ObjectId(id) };
          const user = await productCollection.findOne(query);
          res.send(user);
        });



            // update product
    app.put('/product/:id', async (req, res) => {
      const id = req.params.id;
      const product = req.body;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: true };
      const updateDoc = {
        $set: product,
      };
      const result = await productCollection.updateOne(
        filter,
        updateDoc,
        options
      );
      res.send(result);
    });

        // product delete
        app.delete('/product/:id', async (req, res) => {
          const id = req.params.id;
          const query = { _id: new ObjectId(id) };
          const result = await productCollection.deleteOne(query);
          res.send(result);
        });





    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/user", (req, res) => {
  res.send(user);
});

app.get("/", (req, res) => {
  res.send("User is running");
});

app.listen(port, () => {
  console.log(`User is running on port ${port}`);
});
