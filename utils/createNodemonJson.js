import { writeFileSync } from 'node:fs';

export default function createNodemonJson(dirName) {
    const nodemonJson = {
        watch: ['src'],
        ext: 'ts,js,json',
        ignore: ['src/**/*.spec.ts', 'node_modules', 'dist', 'build'],
        execMap: {
            ts: 'ts-node'
        },
        env: {
            NODE_ENV: 'development'
        },
        events: {
            restart: `echo 'Nodemon restarted! ⚡️'`
        }
    }

    const content = JSON.stringify(nodemonJson, null, 2)

    try {
        writeFileSync(`${dirName}/nodemon.json`, content)
    } catch (err) {
        console.error(err);
    }
}