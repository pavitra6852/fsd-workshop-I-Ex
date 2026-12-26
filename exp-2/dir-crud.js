const fs = require("fs/promises");
const path = require("path");

const dirPath = path.join(__dirname, "demo-folder");
const renamedDirPath = path.join(__dirname, "renamed-folder");

async function runDirCrud() {
  try {
    // Create directory
    await fs.mkdir(dirPath, { recursive: true });
    console.log("Directory created: demo-folder");

    // Create a sample file inside so readdir shows something
    await fs.writeFile(path.join(dirPath, "sample.txt"), "Hello from directory!", "utf-8");

    // Read directory contents
    const files = await fs.readdir(dirPath);
    console.log("Directory contents:", files);

    // Rename directory
    await fs.rename(dirPath, renamedDirPath);
    console.log("Directory renamed to: renamed-folder");

    // Remove directory and its contents
    await fs.rm(renamedDirPath, { recursive: true, force: true });
    console.log("Directory removed: renamed-folder");
  } catch (error) {
    console.error("Directory CRUD error:", error.message);
  }
}

runDirCrud();
