interface statusCodes {
 [key: string]: number;
}

export const httpConstants: statusCodes = {
         CREATED: 201,
         OK: 200,
         BAD_REQUEST: 400,
         NOT_FOUND: 404,
         UNAUTHORIZED: 401,
         FORBIDDEN: 403,
         GONE: 410,
         INTERNAL_SERVER: 500
}

