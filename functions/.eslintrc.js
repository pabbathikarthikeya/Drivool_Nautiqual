/** @format */
module.exports = {
  root: true,
  env: {
    es6: true,
    node: true,
  },
  extends: ["eslint:recommended", "google"],
  parserOptions: {
    ecmaVersion: 8,
    ecmaFeatures: {
      experimentalObjectRestSpread: true,
      jsx: true,
    },
    sourceType: "module",
  },

  rules: {
    quotes: "off",
    camelcase: "off",
    "comma-dangle": "off",
    "linebreak-style": "off",

    "operator-linebreak": [
      "error",
      "after",
      {
        overrides: {
          ":": "before",
          "?": "before",
        },
      },
    ],
    "new-cap": ["error", { newIsCap: false }],
    "max-len": ["error", { code: 2000 }],
    // 'prettier/prettier': ['error', {singleQuote: true}],
    // "linebreak-style": [
    //   "error",
    //   process.env.NODE_ENV === "prod" ? "unix" : "windows",
    // ],
    "quote-props": [2, "as-needed"],
    "no-undef": "off",
    "no-console": "off",
    "no-regex-spaces": "off",
    "no-debugger": "off",
    "object-curly-spacing": [2, "always"],
    indent: ["off", 4],
  },
};
