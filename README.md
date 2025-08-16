# Next Level Form - Interactive Web Application

A modern, responsive web form application built with HTML5, CSS3, JavaScript, Node.js, Express.js, and MongoDB. This project demonstrates advanced form handling with real-time validation, interactive UI elements, and full-stack data persistence.

## 🚀 Features

- **Interactive Form Interface**: Modern, responsive design with dark blue theme
- **Real-time Validation**: Client-side validation for all input fields (email, phone, age, required fields)
- **Visual Hobby Selection**: Custom image-based checkbox interface for hobby selection
- **Dynamic Time Slots**: Conditional display of time slots based on day selection
- **Form Summary Modal**: Preview and confirmation popup before submission
- **Full-stack Integration**: RESTful API with MongoDB database storage
- **Mobile Responsive**: Optimized for all device sizes

## 🛠️ Technical Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Styling**: Custom CSS with Flexbox and responsive design
- **API**: RESTful endpoints for form submission

## 📋 Form Fields

- **Personal Information**: First Name, Last Name, Age, Email, Phone
- **Favorite Game Selection**: Radio buttons (Basketball, Cricket, Hockey, Soccer)
- **Hobby Selection**: Visual image-based checkboxes (Reading, Gardening, Painting)
- **Availability Scheduling**: Day and Time slot dropdowns

## ✅ Validation Features

- Required field validation
- Email format validation
- Phone number format validation (10-15 digits)
- Age range validation (1-100)
- Conditional validation for time slots

## 🎨 UI/UX Highlights

- Modern card-based design with shadow effects
- Smooth hover animations and transitions
- Visual feedback for form interactions
- Professional color scheme and typography
- Accessible form elements with proper labels

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Huzaifababar007/Next-level-form.git
   cd Next-level-form
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure MongoDB**
   - Update the MongoDB connection string in `server.js`
   - Replace the connection URL with your MongoDB Atlas cluster URL

4. **Start the server**
   ```bash
   npm start
   ```

5. **Open the application**
   - Open `next.level.form.1.4.html` in your browser
   - Or serve it through a local server

## 🚀 Usage

1. Fill out the form with your information
2. Select your favorite game and hobbies
3. Choose your availability day and time slot
4. Review your information in the summary popup
5. Confirm to submit the data to the database

## 📁 Project Structure

```
Next-level-form/
├── next.level.form.1.4.html    # Main HTML file
├── next.level.form.1.4.css     # Stylesheet
├── next.level.form.1.4.js      # Frontend JavaScript
├── server.js                   # Express server
├── package.json                # Dependencies
├── models/                     # Database models
│   ├── FormData.js
│   ├── formModel.js
│   └── routes/
│       └── formRoutes.js
├── reading.png                 # Hobby images
├── gardening.png
└── painting.png
```

## 🔧 API Endpoints

- `GET /` - Health check endpoint
- `POST /api/form` - Submit form data

## 🌟 Key Features Explained

### Visual Hobby Selection
The hobby selection uses custom-styled checkboxes with images, providing an intuitive and visually appealing interface for users to select their interests.

### Dynamic Time Slots
Time slots are conditionally displayed based on the selected day, ensuring users only see relevant options and reducing form complexity.

### Form Validation
Comprehensive client-side validation ensures data integrity before submission, providing immediate feedback to users.

### Responsive Design
The application adapts seamlessly to different screen sizes, providing an optimal experience on desktop, tablet, and mobile devices.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Huzaifa Babar**
- GitHub: [@Huzaifababar007](https://github.com/Huzaifababar007)

## 🙏 Acknowledgments

- Modern web development practices
- Responsive design principles
- MongoDB Atlas for database hosting
- Express.js community for excellent documentation

---

**Note**: Make sure to update the MongoDB connection string in `server.js` with your own database credentials before running the application.
