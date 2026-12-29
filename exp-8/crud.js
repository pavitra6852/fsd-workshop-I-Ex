db = db.getSiblingDB("studentDB");
const insertResult = db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
]);
print(
  "After insertMany(): " +
    Object.keys(insertResult.insertedIds).length +
    " documents inserted."
);
printjson(insertResult);

print("\nAll students:");
printjson(db.students.find().toArray());

print("\nQuery: db.students.find({ age: { $gt: 20 } })");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

print("\nSelected student (CSE102):");
printjson(db.students.findOne({ rollNo: "CSE102" }));

const updateResult = db.students.updateOne(
  { rollNo: "CSE102" },
  { $set: { age: 22 } }
);
print("\nAfter updateOne():");
printjson(updateResult);

print("\nUpdated document:");
printjson(db.students.findOne({ rollNo: "CSE102" }));

print("\nStudent to delete (CSE104):");
printjson(db.students.findOne({ rollNo: "CSE104" }));

const deleteResult = db.students.deleteOne({ rollNo: "CSE104" });
print("\nAfter deleteOne():");
printjson(deleteResult);

print("\nRemaining students:");
const remainingStudents = db.students.find().toArray();
printjson(remainingStudents);
print("Total documents in collection: " + remainingStudents.length);
