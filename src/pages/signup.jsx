import Button from '../components/primary-btn';

const signup = () => {
  return (
    <div>
      <img src="/logo.png" alt="logo" width="40px" />
      <div>
        <h5>Welcome to the Profunds</h5>
        <p>Sign up to continue.</p>

        <form action="#" id="signup">
          <div>
            <label htmlFor="">Email*</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Your email address"
              required
            />
          </div>
          <div>
            <label htmlFor="">Password*</label>
            <input
              type="text"
              name="pass"
              id="pass"
              placeholder="Create password"
              required
            />
            <div></div>
            <div></div>
            <Button width="100%" btnTitle="Sign Up"></Button>
          </div>
        </form>

      </div>
    </div>
  );
};

export default signup;
