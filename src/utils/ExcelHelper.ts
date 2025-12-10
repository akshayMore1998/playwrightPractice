//import xlsx

import * as xlsx from 'xlsx';
import * as path from 'path';
import * as fs from 'fs';


interface testRecord{
    Skill1:string;
    Skill2:string;
}


export function readExcelFile(filePath:string,sheetName:string):testRecord[]{
    //check if file exists
    if(!fs.existsSync(filePath)){
        throw new Error(`File not found at path: ${filePath}`);
    }   
    //read the excel file
    const workbook=xlsx.readFile(filePath);
    //get the specified sheet


    const worksheet=workbook.Sheets[sheetName];
    if(!worksheet){
        throw new Error(`Sheet ${sheetName} not found in file: ${filePath}`);
    }   
    //convert sheet to json
    const jsonData=xlsx.utils.sheet_to_json<testRecord>(worksheet);
    return jsonData;
}



//define test data structure 

//create a method to read excel file 
