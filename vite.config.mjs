export default {
  base: "./",
  build: {
    target: ["es2020", "safari14"],
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
};
