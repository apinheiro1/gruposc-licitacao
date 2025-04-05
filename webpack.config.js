const path = require("path");
const { merge } = require("webpack-merge");
const singleSpaDefaults = require("webpack-config-single-spa-react-ts");

module.exports = (webpackConfigEnv, argv) => {
  const defaultConfig = singleSpaDefaults({
    orgName: "gruposc",
    projectName: "licitacao",
    webpackConfigEnv,
    argv,
    outputSystemJS: false,
  });

  return merge(defaultConfig, {
    externals: ["react-router", "@gruposc/env"],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"), // Define `@/` para apontar para `src/`
      },
      extensions: [".ts", ".tsx", ".js", ".jsx"], // Para resolver arquivos sem precisar da extensão
    },
    // modify the webpack config however you'd like to by adding to this object
  });
};
