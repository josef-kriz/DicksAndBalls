import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tsParser from "@typescript-eslint/parser";
import {FlatCompat} from "@eslint/eslintrc";
import typescriptEslint from "@typescript-eslint/eslint-plugin";

const compat = new FlatCompat({
    baseDirectory: import.meta.dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all,
});

export default defineConfig([
    {
        ignores: ['dist/**', 'node_modules/**', 'client/**'],
    },
    {
        files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
        languageOptions: {
            parser: tsParser,
            globals: {
                ...globals.node,
            },
        },
        plugins: {
            "@typescript-eslint": typescriptEslint,
        },
        extends: compat.extends(
            "eslint:recommended",
            "plugin:@typescript-eslint/eslint-recommended",
            "plugin:@typescript-eslint/recommended"
        ),
        rules: {
            "comma-dangle": ["error", {
                "arrays": "always-multiline",
                "objects": "always-multiline",
                "imports": "never",
                "exports": "always",
                "functions": "never",
            }],
            curly: 'off',
        },
    },
]);

// import globals from 'globals'
// import {defineConfig, globalIgnores} from "eslint/config";
// import tsParser from "@typescript-eslint/parser";
// import typescriptEslint from "@typescript-eslint/eslint-plugin";
// import js from "@eslint/js"
// import {FlatCompat} from "@eslint/eslintrc";
//
// const compat = new FlatCompat({
//     baseDirectory: __dirname,
//     recommendedConfig: js.configs.recommended,
//     allConfig: js.configs.all
// });
//
// module.exports = defineConfig([{
//     languageOptions: {
//         parser: tsParser,
//         globals: {
//             ...globals.node,
//         },
//     },
//
//     plugins: {
//         "@typescript-eslint": typescriptEslint,
//     },
//
//     extends: compat.extends(
//         "eslint:recommended",
//         "plugin:@typescript-eslint/eslint-recommended",
//         "plugin:@typescript-eslint/recommended",
//     ),
//
//     rules: {
//         "@typescript-eslint/member-delimiter-style": ["error", {
//             multiline: {
//                 "delimiter": "none",
//             },
//         }],
//
//         "comma-dangle": ["error", {
//             "arrays": "always-multiline",
//             "objects": "always-multiline",
//             "imports": "never",
//             "exports": "always",
//             "functions": "never",
//         }],
//         curly: 'off',
//     },
// }, globalIgnores(["**/node_modules", "**/dist", "**/coverage", "**/client"])]);
