// Config Babel utilisée UNIQUEMENT par Jest (env "test").
// Vite ne lit pas ce fichier (plugin-react: configFile désactivé par défaut),
// et l'env "test" garantit qu'aucun preset ne s'applique hors des tests.
module.exports = {
  env: {
    test: {
      presets: [
        ['@babel/preset-env', { targets: { node: 'current' } }],
        ['@babel/preset-react', { runtime: 'automatic' }],
      ],
    },
  },
}
