# Subscription Tracker API

A robust and scalable subscription management system built with Node.js that helps users track, manage, and receive notifications about their recurring subscriptions.

## 🚀 Features

- **User Authentication & Authorization**: Secure JWT-based authentication system
- **Subscription Management**: Full CRUD operations for managing subscriptions
- **Automated Notifications**: Email reminders for upcoming subscription renewals
- **Workflow Automation**: Background job processing using Upstash QStash
- **Data Persistence**: MongoDB integration for reliable data storage
- **Email Integration**: Automated email notifications using Nodemailer
- **RESTful API**: Clean and intuitive API endpoints
- **Error Handling**: Comprehensive error handling and validation
- **Security**: Built-in security features and best practices

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Queue/Workflow**: Upstash QStash
- **Email Service**: Nodemailer
- **Authentication**: JSON Web Tokens (JWT)
- **Environment Management**: dotenv
- **Validation**: Express Validator (assumed)

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v23 or higher)
- npm or yarn
- MongoDB database (cloud)
- Upstash account for QStash
- Email service credentials (Gmail)

## ⚡ Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/Anirudh808/subscription-tracker-api.git
cd subscription-tracker-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory and add the following variables:

```env
# PORT
PORT=5500
SERVER_URL="http://localhost:5500"
NODE_ENV='development'

# DATABASE
DB_URI=""

# JWT AUTH
JWT_SECRET=""
JWT_EXPIRES_IN=""

# ARCJET
ARCJET_KEY=""
ARCJET_ENV="development"

# QSTASH
QSTASH_URL="http://127.0.0.1:8080"
QSTASH_TOKEN=""

# NODEMAILER
EMAIL_PASSWORD=""
```

### 4. Start the application

```bash
# Development mode
npm run dev
```

The API will be available at `http://localhost:5050` (or your specified PORT).

## 📚 API Documentation

### Authentication Endpoints

```http
POST /api/v1/auth/sing-up
POST /api/v1/auth/sign-in
POST /api/v1/auth/sign-out
```

### Subscription Endpoints

```http
GET    /api/v1/subscriptions          # Get all user subscriptions
POST   /api/v1/subscriptions          # Create new subscription
```

### Notification Endpoints

```http
POST /api/v1/workflow/subscription/reminders       # Send test notification
```

## 🔧 Configuration

### Email Templates

The application includes customizable email templates for:

- Subscription renewal reminders

### Notification Settings

Configure notification timing and frequency:

- 7 days before renewal
- 5 days before renewal
- 3 day before renewal
- 2 day before renewal
- 1 day before renewal

## 🚀 Deployment

### Environment Variables for Production

Ensure all environment variables are properly set in your production environment:

```bash
NODE_ENV=production
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=your-production-jwt-secret
# ... other production configurations
```

### Deployment Platforms

This API can be deployed on:

- **Heroku**: Add `Procfile` with `web: node server.js`
- **Vercel**: Configure `vercel.json` for serverless deployment
- **Railway**: Direct deployment from GitHub
- **DigitalOcean App Platform**: Use the provided `app.yaml`
- **AWS/GCP/Azure**: Container or serverless deployment

## 📝 Scripts

```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
npm test           # Run tests
npm run lint       # Run ESLint
npm run build      # Build for production (if applicable)
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Write descriptive commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**

   - Verify MongoDB is running
   - Check connection string in `.env`
   - Ensure network access (for cloud databases)

2. **Email Not Sending**

   - Verify email service credentials
   - Check spam folder
   - Ensure less secure app access is enabled (for Gmail)

3. **QStash Integration Issues**
   - Verify QStash token
   - Check Upstash console for job status
   - Ensure proper endpoint configuration

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Anirudh**

- GitHub: [@Anirudh808](https://github.com/Anirudh808)
- LinkedIn: [Your LinkedIn Profile]

## 🙏 Acknowledgments

- [Express.js](https://expressjs.com/) for the web framework
- [MongoDB](https://www.mongodb.com/) for the database
- [Upstash](https://upstash.com/) for queue and workflow management
- [Nodemailer](https://nodemailer.com/) for email functionality

## 📞 Support

If you have any questions or run into issues, please:

1. Check the [Issues](https://github.com/Anirudh808/subscription-tracker-api/issues) page
2. Create a new issue with detailed information
3. Join our discussions in the repository

---

⭐ If you found this project helpful, please give it a star on GitHub!
