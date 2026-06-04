const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const webpack = require('webpack');

const isProd = process.env.NODE_ENV === 'production';

module.exports = {
  mode: isProd ? 'production' : 'development',
  entry: ['./client/src/index.jsx'],
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: isProd ? 'assets/[name].[contenthash:8].js' : '[name].js',
    chunkFilename: isProd ? 'assets/[name].[contenthash:8].js' : '[name].js',
    clean: true,
    publicPath: '/',
  },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: 'babel-loader',
      },
      {
        test: /\.css$/,
        use: [
          isProd ? MiniCssExtractPlugin.loader : 'style-loader',
          'css-loader',
          'postcss-loader',
        ],
      },
    ],
  },
  plugins: [
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(isProd ? 'production' : 'development'),
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'client/public/index.html'),
      minify: isProd
        ? {
            collapseWhitespace: true,
            removeComments: true,
            removeRedundantAttributes: true,
          }
        : false,
    }),
    ...(isProd
      ? [
          new MiniCssExtractPlugin({
            filename: 'assets/[name].[contenthash:8].css',
          }),
        ]
      : []),
  ],
  optimization: {
    minimize: isProd,
    minimizer: isProd ? ['...', new CssMinimizerPlugin()] : [],
    splitChunks: isProd
      ? {
          chunks: 'all',
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendor',
            },
          },
        }
      : false,
    runtimeChunk: isProd ? 'single' : false,
  },
  devtool: isProd ? false : 'eval-source-map',
  performance: {
    hints: isProd ? 'warning' : false,
    maxEntrypointSize: 512000,
    maxAssetSize: 512000,
  },
  stats: isProd ? 'errors-warnings' : 'normal',
};
