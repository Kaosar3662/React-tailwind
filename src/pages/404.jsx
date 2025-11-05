import { Link } from 'react-router-dom';
import Button from '../components/primary-btn';
import '../assets/css/var.css';
const notFound = () => {
  return (
    <div>
      <img src="/logo.png" alt="logo" width="40px" />
      <div>
        <h3>The page you are looking dosen't exist</h3>
        <Link to={'/'}>
          <Button btnTitle="Go to Home" />
        </Link>

      </div>
    </div>
  );
};

export default notFound;
