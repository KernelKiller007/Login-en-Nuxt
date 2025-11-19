// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },


  //agregar modulo de vuetify
  modules: [

    ['vuetify-nuxt-module',{
      vuetifyOptions: {
        //cofiguracion de opciones de paquetes MDI
        icons: {
          default: 'mdi',
        },
      },
    }],
  ],

})
