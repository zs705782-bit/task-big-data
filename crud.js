// ملف بيتصل بقاعده البيانات mongodb atlas عن طريق مكتبه mongoose

const mongoose = require("mongoose");

// 1)رابط الاتصال بقاعده البيانات ع

const MONGO_URI =
  "mongodb+srv://zs705782_db_user:YOUR_PASSWORD@cluster0.wutd0br.mongodb.net/universityDB";

// 2) شكل بيانات الطالب اللي هتتخزن في الداتا بيز

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  major: String,
});

// 3) عمل model لجدول/مجموعه الطلاب عشان نتحكم في بياناتهم

const Student = mongoose.model("Student", studentSchema);

async function main() {
  try {
    // الاتصال بالداتابيز

    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    // ---------- CREATE ----------(اضافه طالب جديد)

    const newStudent = await Student.create({
      name: "Ahmed",
      age: 20,
      major: "Computer Science",
    });
    console.log("Created:", newStudent);

    // ---------- READ ----------(قراءه وعرض البيانات)

    const allStudents = await Student.find();
    console.log("All students:", allStudents);

    const oneStudent = await Student.findOne({ name: "Ahmed" });
    console.log("Found one:", oneStudent);

    // ---------- UPDATE ----------(تعديل بيانات الطالب )

    await Student.updateOne({ name: "Ahmed" }, { age: 21 });
    const updated = await Student.findOne({ name: "Ahmed" });
    console.log("Updated:", updated);

    // ---------- DELETE ----------(حذف طالب من الداتا بيز)

    await Student.deleteOne({ name: "Ahmed" });
    console.log("Deleted Ahmed");

    // التأكد إن الطالب اتمسح

    const afterDelete = await Student.find();
    console.log("After delete:", afterDelete);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    // قفل الاتصال

    await mongoose.connection.close();
    console.log("Connection closed");
  }
}

main();
