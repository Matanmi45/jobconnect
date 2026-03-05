class ApiResponseHandler {
    private statusCode: number;
    private data: string;
    private message: string;
    private success: boolean;
    constructor(statusCode: number, data: string, message = "Success") {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400;
    }
}

export { ApiResponseHandler };