## React Component Usage

jsx
// Component.jsx
import { apiCall } from './api';

const MyComponent = () => {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiCall('/api/data', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('API call failed:', error);
      }
    };
    
    fetchData();
  }, []);
  
  return <div>{data ? JSON.stringify(data) : 'Loading...'}</div>;
};