import { resolve } from 'path'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig( {
  build : {
    lib : {
      entry : resolve( import.meta.dirname, 'src/index.ts' ),
      fileName : 'react-anchor-positioning',
      name : 'react-anchor-positioning',
    },
  },
  plugins : [ react(), babel( { presets : [ reactCompilerPreset() ] } ) ],
} )
