// For React frontends dealing with WAF 202 challenges,
// you need to handle CAPTCHA challenges in your HTTP client.

// React HTTP Client with Challenge Handling

javascript
// api.js
const handleWAFChallenge = async (response, originalRequest) => {
  if (response.status === 202) {
    const challengeScript = await response.text();
    
    // Execute WAF challenge script
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.innerHTML = challengeScript;
      document.head.appendChild(script);
      
      // Wait for challenge completion
      window.addEventListener('aws-waf-token-ready', (event) => {
        // Retry original request with token
        fetch(originalRequest.url, {
          ...originalRequest,
          headers: {
            ...originalRequest.headers,
            'x-aws-waf-token': event.detail.token
          }
        }).then(resolve);
      });
    });
  }
  return response;
};

// Enhanced fetch wrapper
export const apiCall = async (url, options = {}) => {
  const response = await fetch(url, {
    ...options,
    headers: {
      'User-Agent': 'MyReactApp/1.0',
      'Accept': 'application/json',
      ...options.headers
    }
  });
  
  return handleWAFChallenge(response, { url, ...options });
};

// ## Alternative: Axios Interceptor

javascript
import axios from 'axios';

axios.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 202) {
      // Handle WAF challenge
      const challengeScript = error.response.data;
      // Execute challenge and retry
    }
    return Promise.reject(error);
  }
);


