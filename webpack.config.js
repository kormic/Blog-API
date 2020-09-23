const path = require('path');
const Dotenv = require('dotenv-webpack');
const nodeExternals = require('webpack-node-externals');
const NodemonPlugin = require('nodemon-webpack-plugin');

module.exports = {
  entry: './src/app.ts',
  mode: 'development',
  target: 'node',
  externals: [nodeExternals()],
  watch: true,
  watchOptions: {
    ignored: /node_modules/
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        loader: 'ts-loader',
        options: {
          configFile: 'tsconfig.dev.json'
        }
      },
    ]
  },
  plugins: [
    new Dotenv({
      path: './.env'
    }),
    new NodemonPlugin()
  ],
  resolve: {
    extensions: ['.ts', '.js'],
  },
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: 'app.js'
  },
  devServer: {
    contentBase: './build',
    compress: true,
    port: 3000
  }
}