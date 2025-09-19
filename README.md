# IDM WAF Bot Control

A React client library for handling AWS WAF bot control challenges and CAPTCHA responses.

## Overview

This library provides utilities to handle AWS WAF 202 challenge responses in React applications, automatically executing challenge scripts and retrying requests with the generated tokens.

## Features

- Automatic WAF challenge detection and handling
- Support for both fetch and Axios HTTP clients
- Token-based request retry mechanism
- React-friendly implementation

## Usage

### Fetch API Implementation

```javascript
import { apiCall } from './api.js';

// Make API calls that automatically handle WAF challenges
const response = await apiCall('/api/endpoint', {
  method: 'POST',
  body: JSON.stringify(data)
});
```

### Axios Implementation

```javascript
import axios from 'axios';
// Axios interceptor is automatically configured
const response = await axios.get('/api/endpoint');
```

## How It Works

1. Detects 202 status responses from AWS WAF
2. Executes the challenge script in the browser
3. Waits for the `aws-waf-token-ready` event
4. Retries the original request with the WAF token

## Installation

Include the `sample.js` file in your React project and import the required functions.

## Requirements

- React application running in a browser environment
- AWS WAF configured with bot control