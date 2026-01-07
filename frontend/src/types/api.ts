export type ApiError = {
    status: number;
    message: string;
    code?: string;
    error?: any;
};

export class ApiFetchError extends Error {
    status: number;
    code?: string;
    responseData?: any;

    constructor(message: string, status: number, code?: string, responseData?: any) {
        super(message);
        this.status = status;
        this.code = code;
        this.responseData = responseData;
    }
}
