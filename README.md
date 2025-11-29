# Handwritten Number Identifier

A modern, polished web application for detecting handwritten digits using React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Drag & Drop Upload**: Easy image upload with drag-and-drop support
- **Real-time Detection**: Instant digit recognition with confidence scores
- **Detection History**: Track all previous detections
- **Clean UI**: Modern, responsive design with Tailwind CSS
- **TypeScript**: Full type safety throughout the application
- **Firebase Ready**: Prepared for Firebase Authentication and Storage integration

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite (Rolldown-vite experimental)
- **State Management**: React Hooks
- **Future Integration**: Firebase (Auth & Storage)

## 📦 Installation

The project is already set up! If you need to reinstall:

```bash
cd handwritten-number-identifier
npm install
```

## 🏃‍♂️ Running the Project

Start the development server:

```bash
npm run dev
```

The app will be available at [http://localhost:5173/](http://localhost:5173/)

## 🏗️ Project Structure

```
handwritten-number-identifier/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── LoginForm.tsx      # Login component
│   │   │   └── SignupForm.tsx     # Signup component
│   │   ├── Layout.tsx             # Main layout wrapper
│   │   ├── UploadCard.tsx         # Image upload component
│   │   ├── ImagePreview.tsx       # Image display component
│   │   ├── ResultDisplay.tsx      # Detection result component
│   │   └── HistoryList.tsx        # History tracking component
│   ├── lib/
│   │   ├── detectDigit.ts         # Digit detection logic
│   │   └── firebaseClient.ts      # Firebase configuration
│   ├── App.tsx                    # Main app component
│   ├── main.tsx                   # App entry point
│   └── index.css                  # Tailwind imports
├── tailwind.config.js             # Tailwind configuration
├── postcss.config.js              # PostCSS configuration
└── package.json
```

## 🎨 Design System

### Colors
- **Primary**: `#2563EB` (blue-600) - Main interactive elements
- **Accent**: `#22C55E` (green-500) - Success states
- **Background**: `#F1F5F9` (slate-100) - Page background
- **Card Background**: White with subtle shadow and rounded-2xl

### Typography
- System UI font stack (default Tailwind)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🚧 Current Implementation

### Working Features
✅ Image upload (drag & drop and click)
✅ Image preview with remove option
✅ Simulated digit detection with confidence scores
✅ Detection history with timestamps
✅ Responsive design
✅ Loading states

### Placeholder Features (Ready for Integration)
⏳ Firebase Authentication (login/signup forms ready)
⏳ Firebase Storage (upload functions stubbed)
⏳ Real ML model integration (currently simulated)

## 🔐 Firebase Setup (Future)

To enable Firebase features:

1. Install Firebase:
   ```bash
   npm install firebase
   ```

2. Update `src/lib/firebaseClient.ts` with your Firebase config

3. Uncomment the Firebase initialization code

4. Add your Firebase credentials:
   ```typescript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_STORAGE_BUCKET",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

## 🤖 ML Model Integration

The `detectDigit.ts` file currently simulates digit detection. To integrate a real model:

### Option 1: TensorFlow.js (Client-side)
```bash
npm install @tensorflow/tfjs
```

### Option 2: Backend API
Update the `detectDigit` function to call your ML API endpoint.

### Option 3: Third-party Services
Integrate services like Google Cloud Vision API or Azure Computer Vision.

## 📱 Responsive Design

The app is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 Next Steps

1. **Add Routing**: Install React Router for navigation
2. **Firebase Integration**: Set up authentication and storage
3. **ML Model**: Integrate real digit detection model
4. **Testing**: Add unit and integration tests
5. **Deployment**: Deploy to Firebase Hosting
6. **PWA**: Add Progressive Web App features

## 📄 License

MIT

## 👨‍💻 Development

Built with ❤️ using modern web technologies.
