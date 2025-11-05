import Button from '../components/primary-btn';


const login = () => {
  return (
    <div>
      <img src="/logo.png" alt="logo" width="40px" />

      <h5>Welcome to the Profunds</h5>
      <p>Log in to continue.</p>

      <form action="#" id="login">
        <div>
          <label htmlFor="">Email*</label>
          <input
            type="email"
            name="email"
            placeholder="Your email address"
            required
          />
        </div>
        <div> ``
          <label htmlFor="">Password*</label>
          <input type="text" name="pass" placeholder="Your password" required />
          <Button width="100%" btnTitle="Log In"></Button>
        </div>
      </form>
    </div>
  );
};

export default login;
