import { writeFileSync } from 'node:fs';

export default function createTsconfig(dirName) {
    const tsconfigJson = {
        compilerOptions: {
            target: 'ES6',
            module: 'ESNext',
            strict: true,
            esModuleInterop: true,
            skipLibCheck: true,
            forceConsistentCasingInFileNames: true,
        },
        'ts-node': {
            esm: true
        },
        include: ['src/**/*.ts'],
        exclude: ['node_modules']
    }

    const content = JSON.stringify(tsconfigJson, null, 2)

    try {
        writeFileSync(`${dirName}/tsconfig.json`, content)
    } catch (err) {
        console.error(err);
    }
}