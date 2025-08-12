import swaggerJSDoc from 'swagger-jsdoc';
const swaggerDefinition = {
    openapi: "3.0.0",
    info: {
        title: "MobiStore Api",
        version: "1.0.0",
        description: "This is an API for MobiStore Api",
    },
};

const options = {
    swaggerDefinition,
    apis: ["routers/*.js"],
};
const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;