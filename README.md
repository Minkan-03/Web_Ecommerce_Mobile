### Services

#### Cloudinary
- **Link**: [Cloudinary Dashboard](https://console.cloudinary.com/pm/c-fe454a1db3cb453ac3a5a0ee6d63a6/developer-dashboard)
- **Description**: Cloudinary is a cloud-based service for managing images and videos. It provides robust tools for image manipulation, optimization, and delivery.

#### GHN
- **Link**: [GHN API Documentation](https://5sao.ghn.dev/order)
- **Description**: Giao Hàng Nhanh (GHN) is a logistics company in Vietnam that offers delivery services. This API allows you to integrate shipping and tracking functionalities into your application.

#### VNP
- **Link**: [VNPAY API Documentation](https://sandbox.vnpayment.vn/apis/)
- **Description**: VNPAY provides payment solutions for online transactions. Use this API to enable secure payment processing in your application.

#### PayPal
- **Link**: [PayPal Developer Portal](https://developer.paypal.com/home/)
- **Description**: PayPal is a widely used payment processing platform. The developer portal offers resources and tools to integrate PayPal payments seamlessly into your application.

### Usage with Makefile
You can use the following `make` commands to manage the project:

```bash
# Install library
make install

# Run development
make run

# Run production
make run ENV=prod

# Clean library
make clean


# Cách run localhost
```bash
# fe
npm install
npm run start

# be 
npm install 
npm run start:dev
