import React, { useEffect } from 'react';
import Admin from "../components/Admin/Admin";
import { useSelector } from 'react-redux';
import { useHistory } from "react-router-dom";

function AdminPage() {
  const history = useHistory();
  const { userInfo } = useSelector(state => state.userSignin);

  useEffect(() => {
    if (!userInfo || !userInfo.isAdmin) {
      history.replace('/');
    }
  }, [userInfo, history]);

  if (!userInfo || !userInfo.isAdmin) {
    return null;
  }

  return (
    <div>
      <Admin />
    </div>
  );
}

export default AdminPage;
