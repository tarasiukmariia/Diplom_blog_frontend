module.exports = {
  blog: {
    input: "http://localhost:3000/api-docs.json",
    output: {
      mode: "tags-split",
      target: "./src/api",
      client: "react-query",
      override: {
        header: () => [],
        mutator: {
          path: "./src/api/custom-instance.ts",
          name: "customInstance",
        },
      },
    },
    hooks: {
      afterAllFilesWrite: [
        "eslint --fix ./src/api",
        "prettier --write ./src/api",
      ],
    },
  },
};
