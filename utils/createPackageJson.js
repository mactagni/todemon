import { writeFileSync } from 'node:fs';

export default function createPackageJson(dirName) {
    const packageJson = {
        name: `${dirName}`,
        type: 'module',
        scripts: {
            dev: 'nodemon --exec node --loader ts-node/esm src/index.ts',
            build: 'tsc',
            start: 'node dist/index.js'
        },
        devDependencies: {
            typescript: '^5.0.0',
            'ts-node': '^10.9.2',
            nodemon: '^3.0.0',
            '@types/node': '^20.0.0'
        }
    }

    const content = JSON.stringify(packageJson, null, 2)

    try {
        writeFileSync(`${dirName}/package.json`, content)
    } catch (err) {
        console.error(err);
    }
}