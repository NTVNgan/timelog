import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'timelogLight',
    themes: {
      timelogLight: {
        dark: false,
        colors: {
          primary: '#3D5AFE',
          secondary: '#3DD9B3',
          background: '#F5F7FB',
          surface: '#FFFFFF',
          error: '#E5484D',
          warning: '#F2B84B',
          success: '#2BAE76',
        },
      },
    },
  },
  defaults: {
    VCard: { rounded: 'lg', elevation: 1 },
    VBtn: { rounded: 'lg' },
    VTextField: { variant: 'outlined', density: 'comfortable' },
    VSelect: { variant: 'outlined', density: 'comfortable' },
  },
})