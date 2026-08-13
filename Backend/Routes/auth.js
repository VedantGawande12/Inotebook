const express = require('express');
const router = express.Router();
const Users = require('../Models/Users');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
var jwt = require('jsonwebtoken');
const JWT_SECRET = 'your_Vedants_key';
const fetchuser = require('../middleware/fetchuser');

//Routes 1:create user using "api/auth/createuser"
router.post(
  '/createuser',
  [
     body('name', 'Enter a valid name').isLength({ min: 3 }),
    body('email', 'Enter a valid email').isEmail(),
    body('password', 'Password must be atleast 5 characters').isLength({ min: 5 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('Validation errors:', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      // Check if user already exists
      let user = await Users.findOne({ email: req.body.email });
      if (user) {
        console.log('User already exists with email:', req.body.email);
        return res.status(400).json({ error: 'Email already registered' });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const secPass = await bcrypt.hash(req.body.password, salt);

      // Create user
      user = await Users.create({
        name: req.body.name,
        email: req.body.email,
        password: secPass,
      });
      const Data={
        user:{ id: user.id }
      }
      const authToken=jwt.sign(Data,JWT_SECRET);
      console.log('Generated JWT Token:', authToken);
      res.json({ success: true, authToken });

      console.log('User created successfully:', user._id);
      res.status(201).json({ success: true, user: { id: user._id, name: user.name, email: user.email } });
    } catch (err) {
      console.error('Error creating user:', err);
      res.status(500).json({
        error: 'Server error while registering user',
        message: err.message,
      });
    }
  }
);


//Routes 2: login user using "api/auth/login"
router.post(
  '/login',
  [
   
    body('email', 'Enter a valid email').isEmail(),
    body('password', 'Password cannot be blank').exists()
  ],
  async (req, res) => {
    let success=false;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('Validation errors:', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    const {email, password } = req.body;
    try{
      let user = await Users.findOne({email});
      if(!user){
        return res.status(400).json({error: "Please try to login with correct credentials"});
      }
      const isPasswordMatch = await bcrypt.compare(password, user.password);
      if(!isPasswordMatch){
        return res.status(400).json({success,error: "Please try to login with correct credentials"});
      }
      const Data={
        user:{ id: user.id }
      }
      const authToken=jwt.sign(Data,JWT_SECRET);
      success=true;
      res.json({ success: true, authToken });
    }catch(err){
      console.error('Error during login:', err);
      res.status(500).json({
        error: 'Server error while logging in',
        message: err.message,
      });
    }
});    

// Routes 3 : get loggedin user details using "api/auth/getuser". login required
router.post('/getuser',fetchuser,async (req, res) => {
try {
  const userId = req.user.id;
  const user = await Users.findById(userId).select("-password");
  res.send(user);}
catch (err) {
  console.error('Error fetching user details:', err);
  res.status(500).json({
    error: 'Server error while fetching user details',
    message: err.message,
  });
}
});
module.exports = router;

/*
POST http://localhost:3000/api/auth
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
*/
