import './less/style.less';
import React from 'react';
import { render } from 'react-dom';
import App from "./js/components/App.js";

const rootElement = document.getElementById("root");
rootElement ? render(<App />, rootElement) : false;