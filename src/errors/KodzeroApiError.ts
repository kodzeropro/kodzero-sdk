class KodzeroApiError extends Error {
    url: string;
    statusCode: number;
    details: string;
    fieldErrors?: Record<string, string[]>;

    constructor(url: string, statusCode: number, message: string, details?: string, fieldErrors?: Record<string, string[]>) {
        
        super(message);

        this.name = "KodzeroApiError";
        this.url = url;
        this.statusCode = statusCode;
        this.details = details || '';
        if (fieldErrors) this.fieldErrors = fieldErrors;
    }
}

export default KodzeroApiError