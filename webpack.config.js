const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = (env, argv) => {
  const isDevelopment = argv.mode === 'development';

  return {
    entry: './src/preview-app/index.tsx',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: '[name].[contenthash].js',
      clean: true,
      publicPath: '/'
    },
    resolve: {
      extensions: ['.ts', '.tsx', '.js', '.jsx', '.css'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@theme': path.resolve(__dirname, 'src/themes/custom'),
        '@preview': path.resolve(__dirname, 'preview'),
        '@components': path.resolve(__dirname, 'src/themes/custom'),
        '@styles': path.resolve(__dirname, 'src/themes/custom'),
        '@config': path.resolve(__dirname, 'src/themes/custom/config'),
        '@assets': path.resolve(__dirname, 'src/themes/custom/assets')
      }
    },
    module: {
      rules: [
        {
          test: /\.(ts|tsx)$/,
          use: {
            loader: 'ts-loader',
            options: {
              transpileOnly: isDevelopment, // Skip type checking in development for faster builds
              compilerOptions: isDevelopment ? {
                skipLibCheck: true,
                noUnusedLocals: false,
                noUnusedParameters: false
              } : undefined
            }
          },
          exclude: /node_modules/
        },
        {
          test: /\.css$/,
          use: [
            isDevelopment ? 'style-loader' : MiniCssExtractPlugin.loader,
            {
              loader: 'css-loader',
              options: {
                importLoaders: 1,
              }
            },
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: [
                    'tailwindcss',
                    'autoprefixer',
                  ]
                }
              }
            }
          ]
        },
        {
          test: /\.(png|jpg|jpeg|gif|svg|webp)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'images/[name][hash][ext]'
          }
        },
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'fonts/[name][hash][ext]'
          }
        }
      ]
    },
    plugins: [
      new webpack.DefinePlugin({
        'process.env': {
          NEXT_PUBLIC_API_BASE_URL: JSON.stringify(process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api'),
          NEXT_PUBLIC_S3_PAGE_BASE_URL: JSON.stringify(process.env.NEXT_PUBLIC_S3_PAGE_BASE_URL || 'https://via.placeholder.com'),
          NEXT_PUBLIC_S3_BASE_URL: JSON.stringify(process.env.NEXT_PUBLIC_S3_BASE_URL || 'https://via.placeholder.com'),
          NEXT_PUBLIC_S3_MEDIA_URL: JSON.stringify(process.env.NEXT_PUBLIC_S3_MEDIA_URL || 'https://via.placeholder.com'),
          NEXT_PUBLIC_PRODUCTS_API_VERSION: JSON.stringify(process.env.NEXT_PUBLIC_PRODUCTS_API_VERSION || 'v1'),
        }
      }),
      new HtmlWebpackPlugin({
        template: './src/preview-app/index.html',
        title: 'Theme Preview'
      }),
      !isDevelopment && new MiniCssExtractPlugin({
        filename: '[name].[contenthash].css',
        chunkFilename: '[id].[contenthash].css'
      }),
      new CopyWebpackPlugin({
        patterns: [
          {
            from: 'src/themes/custom/assets',
            to: 'assets',
            noErrorOnMissing: true
          },
          {
            from: 'theme.config.json',
            to: 'theme.config.json'
          }
        ]
      })
    ].filter(Boolean),
    devServer: {
      port: 8080,
      hot: true,
      open: true,
      historyApiFallback: true,
      static: {
        directory: path.join(__dirname, 'dist')
      },
      proxy: {
        '/api': {
          target: 'http://localhost:3000',
          changeOrigin: true
        }
      }
    },
    optimization: {
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: -10
          },
          default: {
            minChunks: 2,
            priority: -20,
            reuseExistingChunk: true
          }
        }
      }
    },
    performance: {
      hints: isDevelopment ? false : 'warning',
      maxEntrypointSize: 512000,
      maxAssetSize: 512000
    }
  };
};