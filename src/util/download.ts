import rmgRuntime from '@railmapgen/rmg-runtime';

export const downloadAs = (filename: string, type: string, data: any) => {
    return rmgRuntime.downloadAs(filename, type, data);
};

export const downloadBlobAs = (filename: string, blob: Blob) => {
    return rmgRuntime.downloadBlobAs(filename, blob);
};
