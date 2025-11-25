// vite.config.ts
import { defineConfig } from "file:///project/sandbox/node_modules/vite/dist/node/index.js";
import react from "file:///project/sandbox/node_modules/@vitejs/plugin-react/dist/index.mjs";
import svgr from "file:///project/sandbox/node_modules/vite-plugin-svgr/dist/index.js";
var vite_config_default = defineConfig({
  plugins: [svgr(), react()],
  optimizeDeps: {
    //workaround for the problem https://github.com/vitejs/vite/issues/7719
    extensions: [".css"],
    esbuildOptions: {
      plugins: [
        (await import("file:///project/sandbox/node_modules/esbuild-sass-plugin/lib/index.js")).sassPlugin({
          type: "style"
        })
      ]
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvcHJvamVjdC9zYW5kYm94XCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvcHJvamVjdC9zYW5kYm94L3ZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9wcm9qZWN0L3NhbmRib3gvdml0ZS5jb25maWcudHNcIjtpbXBvcnQge2RlZmluZUNvbmZpZ30gZnJvbSAndml0ZSc7XG5pbXBvcnQgcmVhY3QgZnJvbSAnQHZpdGVqcy9wbHVnaW4tcmVhY3QnO1xuaW1wb3J0IHN2Z3IgZnJvbSAndml0ZS1wbHVnaW4tc3Zncic7XG5cbi8vIGh0dHBzOi8vdml0ZWpzLmRldi9jb25maWcvXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICAgIHBsdWdpbnM6IFtzdmdyKCksIHJlYWN0KCldLFxuICAgIG9wdGltaXplRGVwczoge1xuICAgICAgICAvL3dvcmthcm91bmQgZm9yIHRoZSBwcm9ibGVtIGh0dHBzOi8vZ2l0aHViLmNvbS92aXRlanMvdml0ZS9pc3N1ZXMvNzcxOVxuICAgICAgICBleHRlbnNpb25zOiBbJy5jc3MnXSxcbiAgICAgICAgZXNidWlsZE9wdGlvbnM6IHtcbiAgICAgICAgICAgIHBsdWdpbnM6IFtcbiAgICAgICAgICAgICAgICAoYXdhaXQgaW1wb3J0KCdlc2J1aWxkLXNhc3MtcGx1Z2luJykpLnNhc3NQbHVnaW4oe1xuICAgICAgICAgICAgICAgICAgICB0eXBlOiAnc3R5bGUnLFxuICAgICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgfSxcbiAgICB9LFxufSk7XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQWtPLFNBQVEsb0JBQW1CO0FBQzdQLE9BQU8sV0FBVztBQUNsQixPQUFPLFVBQVU7QUFHakIsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDeEIsU0FBUyxDQUFDLEtBQUssR0FBRyxNQUFNLENBQUM7QUFBQSxFQUN6QixjQUFjO0FBQUE7QUFBQSxJQUVWLFlBQVksQ0FBQyxNQUFNO0FBQUEsSUFDbkIsZ0JBQWdCO0FBQUEsTUFDWixTQUFTO0FBQUEsU0FDSixNQUFNLE9BQU8sdUVBQXFCLEdBQUcsV0FBVztBQUFBLFVBQzdDLE1BQU07QUFBQSxRQUNWLENBQUM7QUFBQSxNQUNMO0FBQUEsSUFDSjtBQUFBLEVBQ0o7QUFDSixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
