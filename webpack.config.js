const HtmlWebPackPlugin = require('html-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const path = require('path')

module.exports = {
    mode: 'development',
    devtool: 'cheap-source-map',
    entry: {
        javascript: path.resolve(__dirname, 'src', 'index.jsx'),
    },
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.js',
        publicPath: '/',
    },
    module: {
        rules: [
            {
                test: /\.jsx?$/,
                exclude: /node_modules/,
                use: [
                    'babel-loader', // ES6 and JSX
                ],
            },
            {
                test: /\.html$/,
                use: [
                    'html-loader', // creates html file in /dist
                ],
            },
            {
                test: /\.less$/,
                use: [
                    MiniCssExtractPlugin.loader, // creates css file in /dist
                    'css-loader', // translates CSS into CommonJS
                    'less-loader', // compiles Less to CSS
                ],
            },
        ],
    },
    plugins: [
        new HtmlWebPackPlugin({
            template: './src/index.html',
            filename: 'index.html',
        }),
        new MiniCssExtractPlugin({
            filename: 'style.css',
        }),
    ],
    devServer: {
        port: 4000,
        historyApiFallback: true,
    },
    resolve: {
        extensions: ['.mjs', '.js', '.jsx'],
    },
    node: {
        fs: 'empty',
    },
}
