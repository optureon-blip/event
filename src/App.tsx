import React from 'react';
import Header from './components/Header';
import Organizers from './components/Organizers';
import Speakers from './components/Speakers';
import RegistrationForm from './components/RegistrationForm';
import EventDetails from './components/EventDetails';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Organizers />
      <Speakers />
      <RegistrationForm />
      <EventDetails />
      <Footer />
    </div>
  );
}

export default App;