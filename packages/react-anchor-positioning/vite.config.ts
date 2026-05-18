import { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'

// https://vite.dev/config/
export default defineConfig( {
  build : {
    lib : {
      entry : resolve( import.meta.dirname, 'src/index.ts' ),
      fileName : 'react-anchor-positioning',
      name : 'ReactAnchorPositioning',
      formats : [ 'es', 'cjs' ],
    },
    rolldownOptions : {
      external : [ 'react', 'react-dom' ],
      output : {
        globals : {
          'react' : 'React',
          'react-dom' : 'ReactDOM',
        },
      },
    },
  },
  plugins : [
    dts( {
      insertTypesEntry : true,
    } ),
    react(),
  ],
} )
