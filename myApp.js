//const express = require('express');
//const app = express();

const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI,
   { useNewUrlParser: true, useUnifiedTopology: true });

console.log(process.version);

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    min: 0,
    default: null
  },
  favoriteFoods: {
    type: [String],
    default: []
  }

});

//let Person;

const Person = mongoose.model('Person', personSchema);

//const createAndSavePerson = (done) => {
// done(null /*, data*/);
//};

const createAndSavePerson = (done) => {
  const person = new Person({
    name: "John Doe",
    age: 25,
    favoriteFoods: ["pizza", "hamburger"]
  });
  person.save((err, data) => {
    if (err) return done(err);
    done (null, data);
  });
};

/*
app.get('/record-test1', (req, res) =>{
  createAndSavePerson((err, data) => {
    if (err) return res.status(500).send('Error: ' + err.message);
    res.send('Person saved: ' + data.name);
  });
});
*/

//const createManyPeople = (arrayOfPeople, done) => {
//  done(null /*, data*/);
//};

const createManyPeople = (arrayOfPeople, done) => {
  Person.create(arrayOfPeople, (err, data) => {
    if (err) return done(err);
    done (null, data);
  });
};


//const findPeopleByName = (personName, done) => {
//  done(null /*, data*/);
//};

const findPeopleByName = (personName, done) => {
  Person.find({ name: personName }, (err, data) => {
    if (err) return done(err);
    done (null, data);
  });
};

//const findOneByFood = (food, done) => {
// done(null /*, data*/);
//};

const findOneByFood = (food, done) => {
  Person.findOne({ favoriteFoods: food }, (err, data) => {
    if (err) return done(err);
    done (null, data);
  })
};

//const findPersonById = (personId, done) => {
//  done(null /*, data*/);
//};

const findPersonById = (personId, done) => {
  Person.findById(personId, (err, data) => {
    if (err) return done(err);
    done (null, data);
  })
};

//const findEditThenSave = (personId, done) => {
//  const foodToAdd = "hamburger";

//  done(null /*, data*/);
//};

const findEditThenSave = (personId, done) => {
  const foodToAdd = "hamburger";
  Person.findById(personId, (err, data) => {
    if (err) return done(err);

    data.favoriteFoods.push(foodToAdd);

    data.save((err, data) => {
      if (err) return done(err);
      done (null, data);
    });
  });
};

//const findAndUpdate = (personName, done) => {
//  const ageToSet = 20;

//  done(null /*, data*/);
//};

const findAndUpdate = (personName, done) => {
  const ageToSet = 20;
  Person.findOneAndUpdate({ name: personName }, { age: ageToSet },
     { new: true}, (err, data) => {
      if (err) return done(err);
      done (null, data);
  });
};

//const removeById = (personId, done) => {
// done(null /*, data*/);
//};

const removeById = (personId, done) => {
  Person.findByIdAndDelete(personId, (err, data) => {
    if (err) return done(err);
    done (null, data);
  });
};

//const removeManyPeople = (done) => {
//  const nameToRemove = "Mary";
  
//  done(null /*, data*/);
//};

const removeManyPeople = (done) => {
  const nameToRemove = "Mary";
  Person.deleteMany({ name: nameToRemove }, (err, data) => {
    if (err) return done(err);
    done (null, data);
  });
};

//const queryChain = (done) => {
//  const foodToSearch = "burrito";

//  done(null /*, data*/);
//};

const  queryChain = (done) => {
  const foodToSearch = "burrito";
  Person.find({ favoriteFoods: foodToSearch })
  .sort({ name: 1 }).limit(2).select({ age: 0 })
  .exec((err, data) => {
    if (err) return done(err);
    done (null, data);
  });
};

/*
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
*/
/** **Well Done !!**
/* You completed these challenges, let's go celebrate !
 */

//----- **DO NOT EDIT BELOW THIS LINE** ----------------------------------

exports.PersonModel = Person;
exports.createAndSavePerson = createAndSavePerson;
exports.findPeopleByName = findPeopleByName;
exports.findOneByFood = findOneByFood;
exports.findPersonById = findPersonById;
exports.findEditThenSave = findEditThenSave;
exports.findAndUpdate = findAndUpdate;
exports.createManyPeople = createManyPeople;
exports.removeById = removeById;
exports.removeManyPeople = removeManyPeople;
exports.queryChain = queryChain;
