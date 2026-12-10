import swaggerJsdoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'DATACORE Enterprise DCIM Platform API',
      version: '1.0.0',
      description: 'Multi-Tenant Data Center Infrastructure, Rack/Space Locking, Telemetry, PUE Energy, Alerts, Maintenance & Access Control API',
    },
    servers: [{ url: '/api/v1' }],
    components: { securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } } },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/routes/*.ts'],
});
