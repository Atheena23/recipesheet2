const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()
const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI,{useNewUrlParser:true,useUnifiedTopology:true})
.then(()=>console.log('MongoDb connected successfully'))
.catch((err)=>console.log('Db error: ',err));

const RecipeSchema = new mongoose.Schema({
    title:{
        type: String,
        required:true
    },
    ingredients:{
        type:[String],
        required:true
    },
    instructions:{
        type: String,
        required: true
    },
    cookTime:{
        type:Number,
        required:true
    },
    difficulty:{
        type:String,
        default:"medium"
    }
});
const RecipeSlot = mongoose.model("RecipeSlot",RecipeSchema);

app.post('/api/recipes',(req,res)=>{
    const {title,ingredients,instructions,cookTime} = req.body;

    if(!title||ingredients==null||!instructions||!cookTime){
        res.status(400).json({message:'Title,Ingredients,Instructions and Cooktime are required'})
    }

    const RecipeItem = new RecipeSlot({title,ingredients,instructions,cookTime});
    RecipeItem.save()
    .then(savedItems => {
        res.status(201).json({message:"Item added successfully ",item:savedItems})
    })
    .catch(err=>{
        res.status(500).json({message:'Error adding items',error:err.message})
    })
})

app.get('/api/recipes',(req,res)=>{
    RecipeSlot.find()
    .then(items=>{
        res.json(items)
    })
    .catch(err=>{
        res.status(500).json({message:'Error fetching items',error:err.message})
    });
});

const PORT = process.env.PORT||3001;
app.listen(PORT,()=>{
    console.log(`Server running at ${PORT}`)
})