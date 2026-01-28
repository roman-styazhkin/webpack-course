import webpack from "webpack";
import { buildWebpack } from "./config/build/buildWebpack";
import { BuildPaths, BuildPlatform } from "./config/build/types/types";
import path from "path";

type Mode = 'production' | 'development';

interface EnvVariables {
    mode: Mode;
    port: number;
    platform: BuildPlatform
}

module.exports = (env: EnvVariables) => {
    const paths: BuildPaths = {
        entry: path.resolve(__dirname, 'src', 'index.tsx'),
        output: path.resolve(__dirname, 'dist'),
        html: path.resolve(__dirname, 'public', 'index.html'),
        src: path.resolve(__dirname, 'src'),
        public: path.resolve(__dirname, 'public'),
    };

    const config: webpack.Configuration = buildWebpack({
        mode: env.mode ?? 'development',
        port: env.port ?? 5000,
        paths: paths,
        platform: env.platform ?? 'desktop',
    });

    return config;
}
