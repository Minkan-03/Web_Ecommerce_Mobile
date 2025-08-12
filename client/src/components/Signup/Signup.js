import React, { useState } from 'react';
import './Signup.css';
import { useForm } from "react-hook-form";
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { SignupUser } from '../../actions/UserAction';

function Signup(props) {
    const dispatch = useDispatch();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const { register, handleSubmit, formState: { errors } } = useForm();
    const onSubmit = data => {
        if(password === confirmPassword) {
            dispatch(SignupUser(data));
        } else {
            alert("wrong repeat password");
        }
    };
  
    return (
      <div className="signup-page">
        <h2>ĐĂNG KÍ</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="form-signup">
          <input {...register("name")} placeholder="Tên" required></input>
          <input
            {...register("email")}
            placeholder="Email"
            type="email"
            required
          ></input>
          <input
            {...register("password")}
            placeholder="Mật khẩu"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            required
          ></input>
          <input
            {...register("repeat password")}
            placeholder="Nhập lại mật khẩu"
            type="password"
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          ></input>

          <input type="submit" value="Đăng Kí"></input>
        </form>

        {/* Link to login page, positioned right below the form */}
        <Link to="/login" style={{ color: '#1890ff', marginTop: '1rem' }}>Đăng nhập</Link>
      </div>
    );
}

export default Signup;
