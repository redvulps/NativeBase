module.exports = {
  // presets: ['module:@react-native/babel-preset'],
  presets: ['babel-preset-expo', '@babel/preset-typescript'],
  plugins:
    process.env.NODE_ENV === 'production' ? ['transform-remove-console'] : [],
};
