// 'use strict';

process.env.NODE_ENV='test';
process.env.confirmEmailSecret='test';
process.env.TS_NODE_PROJECT='./tsconfig.spec.json';
process.env.TS_NODE_LOG_ERROR=true;

module.exports = {
    extension: ["ts"],
    spec: "src/Test",
    require: ["reflect-metadata/Reflect", "ts-node/register"],
    watch: true,
    "watch-files": ["lib/**/*.js", "src/Test/**/*.ts"],
    recursive: true,
  };