import { type Configuration as DevServerConfiguration } from "webpack-dev-server";
import { BuildOptions } from "./types/types";

export const buildDevServer = (options: BuildOptions): DevServerConfiguration => {
    const isDev = options.mode === 'development';

    return isDev ? {
        port: options.port ?? 5000,
        open: true,
        historyApiFallback: true,
        hot: true,
    } : undefined
}