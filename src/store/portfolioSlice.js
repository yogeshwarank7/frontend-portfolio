import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'dark', // 'dark' | 'light'
  activeSection: 'home',
  isMenuOpen: false,
  contactForm: {
    name: '',
    email: '',
    subject: '',
    message: '',
  },
  contactSubmitStatus: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
  contactSubmissions: [],
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    setActiveSection: (state, action) => {
      state.activeSection = action.payload;
    },
    toggleMenu: (state) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
    setMenuOpen: (state, action) => {
      state.isMenuOpen = action.payload;
    },
    updateContactForm: (state, action) => {
      state.contactForm = { ...state.contactForm, ...action.payload };
    },
    submitContactFormStart: (state) => {
      state.contactSubmitStatus = 'submitting';
    },
    submitContactFormSuccess: (state) => {
      state.contactSubmitStatus = 'success';
      state.contactSubmissions.push({
        id: Date.now(),
        ...state.contactForm,
        date: new Date().toISOString(),
      });
      // Clear form
      state.contactForm = {
        name: '',
        email: '',
        subject: '',
        message: '',
      };
    },
    submitContactFormFailure: (state) => {
      state.contactSubmitStatus = 'error';
    },
    resetContactStatus: (state) => {
      state.contactSubmitStatus = 'idle';
    },
  },
});

export const {
  toggleTheme,
  setTheme,
  setActiveSection,
  toggleMenu,
  setMenuOpen,
  updateContactForm,
  submitContactFormStart,
  submitContactFormSuccess,
  submitContactFormFailure,
  resetContactStatus,
} = portfolioSlice.actions;

export default portfolioSlice.reducer;
