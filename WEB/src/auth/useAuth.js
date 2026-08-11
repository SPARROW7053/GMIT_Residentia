// Re-export everything from useAuth.jsx
// This file exists only because some bundlers resolve .js before .jsx.
// useAuth.jsx contains all the actual implementation.
export { AuthContext, AuthProvider, useAuth } from './useAuth.jsx';
