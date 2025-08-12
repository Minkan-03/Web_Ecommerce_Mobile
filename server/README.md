## Environment Variables

To run this project, you will need to set up the following environment variables in your `.env` file.

### General Configuration

| Variable Name      | Description                                    |
|--------------------|------------------------------------------------|
| `NODE_ENV`         | The environment in which the application is running (`development`, `production`, etc.) |
| `PORT`             | The port number on which the server runs. Example: `3000` |
| `BASE_URL`         | The base URL of your application. Example: `http://localhost:3000` |

### Authentication & Security

| Variable Name      | Description                                    |
|--------------------|------------------------------------------------|
| `TOKEN_SECRET`     | Secret key used for signing JSON Web Tokens (JWT) for authentication purposes. |

### Payment Integration

| Variable Name      | Description                                    |
|--------------------|------------------------------------------------|
| `PAYPAL_CLIENT_ID` | PayPal Client ID for integrating PayPal payments. |
| `VNP_TMN_CODE`     | Merchant code for VNPAY integration. |
| `VNP_HASH_SECRET`  | Secret hash key for securing VNPAY transactions. |
| `VNP_URL`          | VNPAY API URL for payment processing. |
| `VNP_RETURN_URL`   | Return URL after successful VNPAY payment transaction. |

### Cloudinary Configuration

| Variable Name          | Description                                    |
|------------------------|------------------------------------------------|
| `CLOUDINARY_NAME`       | Cloudinary cloud name used for image storage. |
| `CLOUDINARY_API_KEY`    | Cloudinary API key for accessing resources. |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret for securing the API. |

### Database Configuration

| Variable Name      | Description                                    |
|--------------------|------------------------------------------------|
| `DATABASE_URL`     | URL of your database connection. Example: `postgres://user:password@localhost:5432/database_name` |

### Shipping & Logistics

| Variable Name      | Description                                    |
|--------------------|------------------------------------------------|
| `SHOP_ID`          | Shop ID for shipping provider integration. |
| `TOKEN_GHN`        | Token for authenticating with GHN (shipping service provider). |
