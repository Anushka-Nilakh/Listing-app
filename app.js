const express=require('express');
const app= express();
const mongoose=require('mongoose');
const Listing = require('./models/listing.js');
const path=require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate')



app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate)
app.use(express.static(path.join(__dirname,'/public')));

//Database Connection

main().then(()=>{console.log("connection successful")}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wandarlust');
}


app.listen(3000, ()=>{
    console.log("Server started at port 3000");
});


//Index Route
app.get("/listings", async (req, res) => {
  try {
    const allListings = await Listing.find({});
    res.render("index.ejs", { allListings });
  } catch (err) {
    console.error("Error fetching listings:", err);
    res.status(500).send("Error loading listings");
  }
});

//create new listing route
app.get("/listings/new", (req,res)=>{
    res.render("new.ejs");
})

//Post route
app.post("/listings", async(req,res)=>{
  const newListing = new Listing(req.body.listing)
  await newListing.save();
  res.redirect("/listings")
})

//Edit route
app.get("/listings/:id/edit", async(req,res)=>{
  const {id} = req.params;
  const listing = await Listing.findById(id);
  res.render("edit.ejs",{listing});
})

//Update route
app.put('/listings/:id', async(req,res)=>{
  const {id} = req.params;
  const listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});
  res.redirect(`/listings/${id}`);
})

// Delete route
app.delete('/listings/:id', async(req,res)=>{
  const {id} = req.params;
  let deletedListing=await Listing.findByIdAndDelete(id);
  res.redirect('/listings');
})

//Show Route
app.get("/listings/:id",async(req,res)=>{
     const {id}= req.params;
     const listing = await Listing.findById(id);
     res.render("show.ejs",{listing});
})





app.get("/",(req,res)=>{
    res.send("Working");
})