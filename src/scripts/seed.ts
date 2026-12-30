import { lessons, course } from "@/content/course";

async function main() {
  console.log(`Seed scaffold: one course (${course.title}) and ${lessons.length} lessons.`);
  console.log("Wire course and lesson records to a database transaction.");
}

main();
