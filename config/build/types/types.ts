export interface BuildPaths {
    html: string;
    entry: string;
    output: string;
    src: string;
    public: string;
}

export type BuildMode = 'production' | 'development';
export type BuildPlatform = 'mobile' | 'desktop';

export interface BuildOptions {
    port: number;
    mode: BuildMode;
    paths: BuildPaths;
    platform: BuildPlatform;
}