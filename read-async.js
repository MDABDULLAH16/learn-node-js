import { readFile, writeFile } from "node:fs";

readFile("./text.txt",'utf-8', (err, data) => {
  if (err) throw err;
    console.log(data);
    writeFile('./text2.txt', data, (err) => {
        console.log(err);
        
    })
});
