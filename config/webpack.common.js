const path = require("path");
const nodeExternals = require("webpack-node-externals");

module.exports = {
  entry: path.join(__dirname, "..", "src", "app.ts"),
  target: "node",
  externals: [nodeExternals()],
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        loader: "ts-loader",
        options: {
          configFile: "tsconfig.dev.json", // TODO: split tsconfig to prod - dev
        },
      },
    ],
  },
  resolve: {
    extensions: [".ts", ".js"],
  },
};
