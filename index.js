#!/usr/bin/env node

import { argv } from 'node:process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

import createPackageJson from './utils/createPackageJson.js';
import createTsconfig from './utils/createTsconfig.js';
import createNodemonJson from './utils/createNodemonJson.js';

const userDirInput = argv[3];

/**
 * 
 * Creates a skeleton Node project with Typescript and Nodemon installed
 * @param {*} dirName 
 * @returns 
 */
function createProject(dirName) {
    try {
        if(process.argv[2] !== 'create') {
            console.log('-ERROR: "create" command missing')
            return;
        }

        if(!dirName) {
            console.log('-ERROR: Provide a folder name.')
            return;
        }

        if(existsSync(dirName)) {
            console.log('-ERROR: Directory already exists, pick a different name.')
            return;
        }

        mkdirSync(`${dirName}/src`, { recursive: true })
        writeFileSync(`${dirName}/src/index.ts`, '')

        const gitignoreContent = 'node_modules\n.env';
        writeFileSync(`${dirName}/.gitignore`, gitignoreContent);
        writeFileSync(`${dirName}/.env`, '');

        createPackageJson(dirName);
        createTsconfig(dirName);
        createNodemonJson(dirName);

        console.log(`cd ${dirName}\nnpm install\nnpm run dev`)

    } catch (err) {
        console.error(err);
    }
}

createProject(userDirInput);


