import validateApiResponse from '../../utils/validateApiResponse.js';
import KodzeroApiError from '../../errors/KodzeroApiError.js';

const mockResponse = (status: number, body: any) => ({
    ok: false,
    status,
    url: 'https://example.com/cars',
    statusText: 'Bad Request',
    json: async () => body
}) as unknown as Response;

describe('validateApiResponse', () => {
    test('exposes fieldErrors from validation error response', async () => {
        const fieldErrors = {
            model: ['Value must have at least 15 characters'],
            'random.test': ["Missing value for 'random.test'"]
        };

        const promise = validateApiResponse(mockResponse(400, { ok: false, error: 'Validation failed', fieldErrors }));

        await expect(promise).rejects.toBeInstanceOf(KodzeroApiError);
        await expect(promise).rejects.toMatchObject({ statusCode: 400, details: 'Validation failed', fieldErrors });
    });

    test('leaves fieldErrors undefined when absent', async () => {
        const error = await validateApiResponse(mockResponse(400, { ok: false, error: 'Bad input' })).catch(e => e);

        expect(error.details).toBe('Bad input');
        expect(error.fieldErrors).toBeUndefined();
    });
});
