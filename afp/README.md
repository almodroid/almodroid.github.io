# Advanced Freelancers Portal (AFP)

A comprehensive TypeScript React application for freelancers to manage their projects, clients, and earnings.

## Features

- **Project Management**: Browse and manage freelance projects
- **Dashboard**: Track active projects, earnings, and proposals
- **User Profiles**: Freelancer and client profile management
- **TypeScript**: Full type safety throughout the application
- **Modern Stack**: Built with React 19, TypeScript, and Vite

## Tech Stack

- **React 19.1.1**: Latest React with modern features
- **TypeScript 5.9**: Type-safe development
- **Vite 7**: Fast build tool and dev server
- **ESLint**: Code quality and consistency

## Project Structure

```
afp/
├── src/
│   ├── components/    # Reusable UI components
│   ├── pages/         # Page components (Home, Dashboard, etc.)
│   ├── services/      # API calls and business logic
│   ├── types/         # TypeScript type definitions
│   ├── utils/         # Utility functions
│   ├── hooks/         # Custom React hooks
│   ├── context/       # React context providers
│   └── assets/        # Static assets
├── public/            # Public static files
└── package.json       # Project dependencies
```

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

### Lint

Run ESLint:

```bash
npm run lint
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Future Enhancements

- Authentication system
- Real-time notifications
- Payment integration
- Advanced search and filtering
- Messaging system
- File uploads for portfolios
- Rating and review system

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
