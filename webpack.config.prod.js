const path = require('path');
const webpack = require('webpack');
const TerserPlugin = require('terser-webpack-plugin');
const CompressionPlugin = require('compression-webpack-plugin');
const { SplitChunksPlugin } = require('webpack').optimize;
const HtmlWebpackPlugin = require('html-webpack-plugin');
const InterpolateHtmlPlugin = require('interpolate-html-plugin');
const Dotenv = require('dotenv-webpack');

// const OptimizeCSSAssetsPlugin = require('optimize-css-assets-webpack-plugin');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
    mode: 'production',
    entry: './src/index.js',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].[contenthash].js', // Use [contenthash] to make the filename unique
        publicPath: '/',
    },
    performance: {
        hints: false

    },
    optimization: {
        minimizer: [
            new TerserPlugin({
                terserOptions: {
                    compress: {
                        drop_console: true, // Remove console.log statements
                    },
                },
            }),
        ],
        splitChunks: {
            chunks: 'all',
        },
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, 'public', 'index.html'), // Path to your HTML template
            minify: {
                collapseWhitespace: true, // Minify the HTML output
                removeComments: true,
            },
        }),
        new InterpolateHtmlPlugin({
            PUBLIC_URL: 'public' // can modify `static` to another name or get it from `process`
        }),
        new CompressionPlugin(), // Apply gzip compression to assets
        new SplitChunksPlugin(), // Split chunks into separate files
        new Dotenv(), // Load environment variables from .env file
        new webpack.ProvidePlugin({
            "React": "react",
        }),
    ],
    resolve: {
        extensions: ['.js', '.jsx'],
        alias: {
            '@': path.resolve(__dirname, 'src'),
            // Other aliases
        },
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env', '@babel/preset-react'],
                    },
                },
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
            },
            {
                test: /\.(svg|png|ico|jpe?g))$/,
                use: ['file-loader'],
            },
            {
                test: /\.json$/,
                loader: 'json-loader',
                type: 'javascript/auto',
            },
        ],
    },
    devServer: {
        compress: true,
        static: path.resolve(__dirname, 'dist'),
        port: 3000,
        historyApiFallback: true
    },
};
