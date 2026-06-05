const path = require('path');
const nodeExternals = require('webpack-node-externals');
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');
const tsconfigAppPath = path.join(__dirname, '..', 'tsconfig.app.json');

module.exports = {
  entry: path.join(__dirname, '..', 'src', 'app.ts'),
  target: 'node',
  externals: [nodeExternals()],
  optimization: {
    minimize: false
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        loader: 'ts-loader',
        options: {
          configFile: tsconfigAppPath
        }
      }
    ]
  },
  resolve: {
    plugins: [
      new TsconfigPathsPlugin({
        configFile: tsconfigAppPath
      })
    ],
    extensions: ['.ts', '.js']
  }
};
