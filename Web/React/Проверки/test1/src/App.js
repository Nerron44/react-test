import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductList from './components/ProductList';
import './App.css';

const App = () => {
    const scrollToFooter = () => {
        document.querySelector('footer').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="App">
            <Header onScrollToFooter={scrollToFooter} />
            <main>
                <ProductList />
            </main>
            <Footer />
        </div>
    );
};

export default App;
