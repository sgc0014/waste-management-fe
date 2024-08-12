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
    mode: 'development',
    entry: './src/index.js',
    devtool: 'source-map',
    performance: {
        hints: false

    },
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.js', // Use [contenthash] to make the filename unique
        publicPath: '/',
    },
    optimization: {
        minimizer: [
            new TerserPlugin(),
        ],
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
                test: /\.(svg|png|ico)$/,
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
        static: [{
            directory: path.resolve(__dirname, 'public'), // Serve static files from the public directory
            publicPath: '/', // Serve them from the root
        },
        {
            directory: path.resolve(__dirname, 'dist'), // Also serve files from the dist directory
            publicPath: '/dist', // You can serve them under a specific path
        }],
        port: 3000,
        historyApiFallback: true
    },
};
