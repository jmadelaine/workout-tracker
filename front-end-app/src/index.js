import './less/style.less';
import React, { Component } from 'react';
import ReactDOM from 'react-dom';
import App from "./js/components/App.js";

console.log('started...');

const rootElement = document.getElementById("root");
rootElement ? ReactDOM.render(<App />, rootElement) : false;