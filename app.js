const {MongoClient} = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');
// client.connect()
// .then(() => {
//     console.log('Connected to MongoDB');
// })
// .catch(err => {
//     console.error('Error connecting to MongoDB', err);
// })
// .finally(() => {
//     client.close();
// });
async function run() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');
        const db = client.db('university');
        const students = db.collection('students');

        //Insert  a new student
        // const result = await students.insertOne({name: 'Dina', age: 22, 
        // department: 'Computer Science'});
        // console.log('Inserted student with _id:', result.insertedId);

        //Inser many
        // const manyResults = await students.insertMany([
        //     {name: 'Amina', age: 23, department: 'Graphic Design'},
        //     {name: 'Najma', age: 21, department: 'Developer'},
        //     {name: 'Mohammed', age: 30, department: 'Developer'}
        // ]);
        // console.log('Inserted students with _ids:', manyResults.insertedIds);

        //find all
        // const allStudents = await students.find().toArray();
        // console.log('All students:', allStudents);
        
        //find with filter
        // const devStudents = await students.find({department: 'Developer'}).toArray();
        // console.log('Developer students:', devStudents);

        //find with projection (only names and department)
        // const projectedStudents = await students.find({}, {projection: {name: 1, department: 1}}).toArray();
        // console.log('Projected students:', projectedStudents);

        //update one 
        // const updateResult = await students.updateOne(
        //     {name: 'Dina'},
        //     {$set: {age: 23}}
        // );
        // console.log('Updated documents count:', updateResult.modifiedCount);

        //update many 
        // const updateManyResult = await students.updateMany(
        //     {department: 'Developer'},
        //     {$set: {department: 'Software Engineering'}}
        // );
        // console.log('Updated documents count:', updateManyResult.modifiedCount);

        //delete one
        // const deleteResult = await students.deleteOne({name: 'Amina'});
        // console.log('Deleted documents count:', deleteResult.deletedCount);

        //delete many
        const deleteManyResult = await students.deleteMany({department: 'Software Engineering'});
        console.log('Deleted documents count:', deleteManyResult.deletedCount);

    } catch (err) {
        console.error('Error connecting to MongoDB', err);
    } finally {
        await client.close();
    }
}
run();